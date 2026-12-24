import { expect, test } from '@playwright/test'

const routes = [
  { path: '/', name: 'Home' },
  { path: '/about', name: 'About' },
  { path: '/live-projects', name: 'Live Projects' },
  { path: '/opportunities', name: 'Opportunities compatibility route' },
  { path: '/initiatives', name: 'Initiatives' },
  { path: '/community', name: 'Community' },
  { path: '/community-archive', name: 'Community Archive' },
  { path: '/journey', name: 'Journey' },
  { path: '/speakup', name: 'SpeakUp' },
  { path: '/campus-connect', name: 'Campus Connect' },
  { path: '/colleges', name: 'Colleges' },
  { path: '/brands', name: 'Brands' },
  { path: '/builder-lab', name: 'Builder Lab' },
  { path: '/portfolio-builder', name: 'Portfolio Builder' },
  { path: '/streak-arena', name: 'Streak Arena' },
  { path: '/leadership', name: 'Leadership' },
  { path: '/member-portal', name: 'Member Portal' },
  { path: '/admin-console', name: 'Admin Console' },
  { path: '/contact', name: 'Contact' },
  { path: '/__test_not_found__', name: '404' },
]

async function openRoute(page, path) {
  await page.goto(path, { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
}

async function selectJourneyAnswer(page, label) {
  await page.getByRole('button', { name: label, exact: true }).click()
  await expect(page.getByRole('button', { name: label, exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
}

test.describe('all routes', () => {
  for (const { path, name } of routes) {
    test(`${name} renders a page heading`, async ({ page }) => {
      await openRoute(page, path)
      await expect(page.getByRole('heading', { level: 1 })).not.toHaveText('')
    })
  }

  test('route changes and internal links resolve; unknown paths render the 404 page', async ({ page }) => {
    for (const { path } of routes) {
      await openRoute(page, path)
      const linkTargets = await page.locator('a[href]').evaluateAll((anchors) =>
        anchors.map((anchor) => ({
          href: anchor.getAttribute('href'),
          target: anchor.getAttribute('target'),
          rel: anchor.getAttribute('rel'),
        })),
      )

      for (const link of linkTargets) {
        expect(link.href, `${path} contains an empty link`).toBeTruthy()
        if (link.href.startsWith('#')) {
          const targetId = decodeURIComponent(link.href.slice(1))
          await expect(page.locator(`#${targetId}`), `${path} ${link.href}`).toHaveCount(1)
        } else if (link.href.startsWith('/')) {
          const destination = new URL(link.href, 'http://localhost')
          expect(routes.some((route) => route.path === destination.pathname), `${path} -> ${link.href}`).toBe(true)
        } else if (link.target === '_blank') {
          expect(link.rel).toContain('noreferrer')
        }
      }
    }

    await openRoute(page, '/__test_not_found__')
    await expect(page.getByText('404 / Page not found')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Return home' })).toHaveAttribute('href', '/')
  })

  test('routes do not throw runtime exceptions or log browser console errors', async ({ page }) => {
    const exceptions = []
    const consoleErrors = []
    page.on('pageerror', (error) => exceptions.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text())
    })

    for (const { path } of routes) {
      await openRoute(page, path)
    }

    expect(exceptions).toEqual([])
    expect(consoleErrors).toEqual([])
  })

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`all routes have no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      for (const { path, name } of routes) {
        await openRoute(page, path)
        const dimensions = await page.evaluate(() => ({
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
        }))
        expect(
          dimensions.scrollWidth,
          `${name} overflows at ${width}px (${dimensions.scrollWidth}/${dimensions.clientWidth})`,
        ).toBeLessThanOrEqual(dimensions.clientWidth)
      }
    })
  }
})

test.describe('navigation and information pages', () => {
  test('desktop sidebar navigation changes route and active state', async ({ page }) => {
    await openRoute(page, '/')
    await page.getByRole('link', { name: 'About InteractUp' }).click()
    await expect(page).toHaveURL(/\/about$/)
    await expect(page.getByRole('link', { name: 'About InteractUp' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  test('mobile navigation opens, closes with Escape, and closes after navigation', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await openRoute(page, '/')
    const menuButton = page.locator('.mobile-menu-toggle')
    await menuButton.click()
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Escape')
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    await menuButton.click()
    await page.getByRole('link', { name: 'About InteractUp' }).click()
    await expect(page).toHaveURL(/\/about$/)
    await expect(page.locator('.site-header')).not.toHaveClass(/is-open/)
  })

  test('navigation after scrolling resets to the top and browser history works', async ({ page }) => {
    await openRoute(page, '/')
    await page.evaluate(() => window.scrollTo(0, 500))
    await page.getByRole('link', { name: 'About InteractUp' }).click()
    await expect(page).toHaveURL(/\/about$/)
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
    await page.goBack()
    await expect(page).toHaveURL(/\/$/)
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
    await page.goForward()
    await expect(page).toHaveURL(/\/about$/)
  })

  test('About, Colleges and Brands section links reach their targets', async ({ page }) => {
    for (const [path, linkName, targetId] of [
      ['/about', 'Explore the ecosystem', 'about-story'],
      ['/colleges', 'What collaboration can include', 'college-possibilities'],
      ['/brands', 'Explore possibilities', 'brand-possibilities'],
    ]) {
      await openRoute(page, path)
      await page.getByRole('link', { name: new RegExp(linkName) }).click()
      await expect(page).toHaveURL(new RegExp(`#${targetId}$`))
      await expect(page.locator(`#${targetId}`)).toBeVisible()
    }
  })

  test('Member Portal and Admin Console stay informational and do not imply authentication', async ({ page }) => {
    for (const [path, explanation] of [
      ['/member-portal', 'does not authenticate users'],
      ['/admin-console', 'no admin login or controls'],
    ]) {
      await openRoute(page, path)
      await expect(page.getByText(new RegExp(explanation, 'i'))).toBeVisible()
      await expect(page.locator('form')).toHaveCount(0)
      await expect(page.getByRole('button')).toHaveCount(0)
      await expect(page.getByRole('link', { name: /official reference/i })).toHaveAttribute(
        'href',
        'https://interactup.in/',
      )
    }
  })
})

test.describe('pathway explorer', () => {
  test('search supports partial matches, no results, clear and combined filters', async ({ page }) => {
    await openRoute(page, '/live-projects')
    const search = page.getByRole('searchbox', {
      name: 'Search by title, description, or category',
    })
    await search.fill('mystery')
    await expect(page.getByRole('heading', { name: 'Mystery Audit' })).toBeVisible()
    await expect(page.locator('.opportunity-result-count')).toContainText('1 of')

    await search.fill('nothing-matches-this')
    await expect(page.getByRole('heading', { name: 'No matching pathways found' })).toBeVisible()
    await page.getByRole('button', { name: 'Clear search and filters' }).click()
    await expect(search).toHaveValue('')
    await expect(page.locator('.opportunity-card')).toHaveCount(11)

    await page.getByRole('button', { name: 'Competitions', exact: true }).click()
    await page.getByLabel('Filter by opportunity type').selectOption('Competition pathway')
    await expect(page.locator('.opportunity-card')).toHaveCount(1)
    await expect(page.locator('.opportunity-card h3')).toContainText('Competitions')
    await page.getByRole('button', { name: 'Clear filters' }).click()
    await expect(page.locator('.opportunity-card')).toHaveCount(11)
  })

  test('details dialog matches the selected item, receives focus, closes with Escape and backdrop', async ({ page }) => {
    await openRoute(page, '/opportunities')
    const firstCard = page.locator('.opportunity-card').first()
    const title = await firstCard.locator('h3').textContent()
    await firstCard.getByRole('button', { name: 'Details' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('heading', { level: 2 })).toHaveText(title.trim())
    await expect(dialog.getByRole('button', { name: 'Close opportunity details' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()

    await firstCard.getByRole('button', { name: 'Details' }).click()
    await page.mouse.click(0, 0)
    await expect(dialog).not.toBeVisible()
  })
})

test.describe('local interactive experiences', () => {
  test('Journey validates empty answers, recommends pathways, and resets', async ({ page }) => {
    await openRoute(page, '/journey')
    await page.getByRole('button', { name: 'Find My Circle' }).click()
    await expect(page.getByRole('alert')).toContainText('Choose your profile')

    await selectJourneyAnswer(page, 'Student')
    await selectJourneyAnswer(page, 'Public speaking & debate')
    await selectJourneyAnswer(page, '1–2 hours')
    await page.getByRole('button', { name: 'Find My Circle' }).click()
    await expect(page.getByRole('heading', { name: 'A few circles to explore.' })).toBeVisible()
    await expect(page.locator('.journey-result-card')).toHaveCount(2)
    await expect(page.getByText(/local rule-based suggestions/i)).toBeVisible()
    await page.getByRole('button', { name: 'Change answers' }).click()
    await expect(page.locator('.journey-choice.is-selected')).toHaveCount(0)
    await expect(page.locator('.journey-results')).toHaveCount(0)
  })

  test('Community and Initiative stage controls update content accessibly', async ({ page }) => {
    await openRoute(page, '/community')
    const communityJourney = page.locator('.community-journey')
    const connect = communityJourney.getByRole('button', { name: /Connect/ })
    await connect.click()
    await expect(connect).toHaveAttribute('aria-pressed', 'true')
    await expect(communityJourney.getByRole('status')).toContainText('STEP 02')
    await expect(communityJourney.getByRole('status')).toContainText('Connect')

    await openRoute(page, '/initiatives')
    const progression = page.locator('.initiative-progression')
    const stage = progression.getByRole('button', { name: /Participate/ })
    await stage.click()
    await expect(stage).toHaveAttribute('aria-pressed', 'true')
    await expect(progression.getByRole('status')).toContainText('Participate')
  })

  test('SpeakUp generates an in-category prompt, timer can pause and reset, and ratings update reflection', async ({ page }) => {
    await openRoute(page, '/speakup')
    await page.getByRole('button', { name: 'Technology', exact: true }).click()
    await page.getByRole('button', { name: 'Generate a topic' }).click()
    await expect(page.locator('.speakup-topic-display')).toContainText('TECHNOLOGY / QUICK PROMPT')
    await page.getByRole('button', { name: 'Start', exact: true }).click()
    await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible()
    await expect(page.getByLabel(/seconds remaining/)).toContainText('29')
    await page.getByRole('button', { name: 'Pause' }).click()
    await expect(page.locator('.speakup-timer-hint')).toContainText('Timer paused')
    await page.getByRole('button', { name: 'Reset' }).click()
    await expect(page.locator('.speakup-timer span')).toHaveText('30')

    for (const area of ['Clarity', 'Confidence', 'Structure', 'Engagement']) {
      await page.getByLabel(`${area} self-assessment`).selectOption('5')
    }
    await expect(page.locator('.speakup-reflection')).toContainText('5.0 / 5')
    await page.getByLabel('Clarity self-assessment').selectOption('1')
    await expect(page.locator('.speakup-reflection')).toContainText('4.0 / 5')
  })

  test('Community Archive category filters change scene count and reset', async ({ page }) => {
    await openRoute(page, '/community-archive')
    await page.getByRole('button', { name: 'Speaking', exact: true }).click()
    await expect(page.locator('.archive-card')).toHaveCount(1)
    await expect(page.locator('.archive-result-count')).toContainText('Showing 1 illustrative scene')
    await page.getByRole('button', { name: 'Meetups', exact: true }).click()
    await expect(page.locator('.archive-card')).toHaveCount(2)
    await page.getByRole('button', { name: 'All', exact: true }).click()
    await expect(page.locator('.archive-card')).toHaveCount(6)
  })

  test('Portfolio Builder generates as fields change, copies, reports clipboard errors and resets', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text) => {
            if (localStorage.getItem('failClipboard') === 'true') {
              throw new Error('Clipboard denied')
            }
            localStorage.setItem('copiedText', text)
          },
        },
      })
    })
    await openRoute(page, '/portfolio-builder')
    await page.getByRole('button', { name: 'Copy draft' }).click()
    await expect(page.locator('.portfolio-copy-status')).toContainText('Add at least one detail')

    await page.getByLabel('Name').fill('Asha')
    await page.getByLabel('Current role or area of study').fill('Design student')
    await page.getByLabel('Topics or fields that interest you').fill('Inclusive technology')
    await page.getByLabel('A project, skill, or experience you want to mention').fill('A community project')
    await expect(page.locator('.portfolio-draft')).toContainText('I am a Design student.')
    await page.getByRole('button', { name: 'Copy draft' }).click()
    await expect(page.locator('.portfolio-copy-status')).toContainText('Draft copied')
    await expect.poll(() => page.evaluate(() => localStorage.getItem('copiedText'))).toContain('Asha')

    await page.evaluate(() => localStorage.setItem('failClipboard', 'true'))
    await page.getByRole('button', { name: 'Copy draft' }).click()
    await expect(page.locator('.portfolio-copy-status')).toContainText('Could not access the clipboard')
    await page.getByRole('button', { name: 'Clear draft' }).click()
    await expect(page.getByLabel('Name')).toHaveValue('')
    await expect(page.locator('.portfolio-copy-status')).toContainText('Draft cleared')
  })

  test('Streak Arena increments repeatedly, updates milestones and resets', async ({ page }) => {
    await openRoute(page, '/streak-arena')
    const add = page.getByRole('button', { name: 'Add demo action' })
    await add.click()
    await add.click()
    await add.click()
    await expect(page.locator('.streak-progress h2')).toHaveText('Three local practice actions')
    await expect(page.locator('.streak-status')).toContainText('not an official streak')
    await add.click()
    await add.click()
    await expect(page.locator('.streak-progress h2')).toHaveText('Five local practice actions')
    await page.getByRole('button', { name: 'Reset' }).click()
    await expect(page.locator('.streak-progress h2')).toHaveText('First steps')
  })

  test('Contact validates, prepares a local summary, handles clipboard failures and clears', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text) => {
            if (localStorage.getItem('failClipboard') === 'true') throw new Error('Clipboard denied')
            localStorage.setItem('copiedEnquiry', text)
          },
        },
      })
    })
    await openRoute(page, '/contact')
    await page.getByRole('button', { name: 'Prepare my enquiry' }).click()
    await expect(page.locator('.contact-field-error')).toHaveCount(4)

    await page.getByLabel('Your name').fill('Asha')
    await page.getByLabel('Email address').fill('not-an-email')
    await page.getByLabel('Enquiry type').selectOption('Student')
    await page.getByLabel('Your message').fill('I would like to learn more.')
    await page.getByRole('button', { name: 'Prepare my enquiry' }).click()
    await expect(page.getByText('Enter a valid email address.')).toBeVisible()

    await page.getByLabel('Email address').fill('asha@example.com')
    await page.getByRole('button', { name: 'Prepare my enquiry' }).click()
    await expect(page.getByLabel('Copyable enquiry summary')).toContainText('Name: Asha')
    await expect(page.locator('.contact-status')).toContainText('has not been sent')
    await page.getByRole('button', { name: 'Copy summary' }).click()
    await expect(page.locator('.contact-copy-status')).toContainText('copied')
    await expect.poll(() => page.evaluate(() => localStorage.getItem('copiedEnquiry'))).toContain('asha@example.com')

    await page.evaluate(() => localStorage.setItem('failClipboard', 'true'))
    await page.getByRole('button', { name: 'Copy summary' }).click()
    await expect(page.locator('.contact-copy-status')).toContainText('unavailable')
    await page.getByRole('button', { name: 'Clear form' }).click()
    await expect(page.getByLabel('Your name')).toHaveValue('')
    await expect(page.locator('.contact-summary')).toHaveCount(0)
    await expect(page.locator('.contact-status')).toContainText('Form cleared')
  })

  test('Campus FAQ accordion works by mouse and keyboard', async ({ page }) => {
    await openRoute(page, '/campus-connect')
    const item = page.locator('.campus-faq-list details').first()
    const summary = item.locator('summary')
    await summary.focus()
    await page.keyboard.press('Enter')
    await expect(item).toHaveAttribute('open', '')
    await page.keyboard.press('Enter')
    await expect(item).not.toHaveAttribute('open', '')
    await summary.click()
    await expect(item).toHaveAttribute('open', '')
  })
})
