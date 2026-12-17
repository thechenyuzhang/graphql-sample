const assert = require('node:assert/strict')
const test = require('node:test')
const { feed } = require('../src/resolvers/Query')

for (const filter of [undefined, '', 'graph']) {
  test('feed count and page share a predicate for ' + JSON.stringify(filter), async () => {
    const where = filter
      ? { OR: [{ description_contains: filter }, { url_contains: filter }] }
      : {}
    const prisma = {
      linksConnection(args) {
        assert.deepEqual(args, { where })
        return { aggregate: () => ({ count: async () => 7 }) }
      },
      async links(args) {
        assert.deepEqual(args, { where, first: 1, skip: 2, orderBy: 'createdAt_DESC' })
        return [{ id: 'third' }]
      },
    }
    const result = await feed(null, { filter, first: 1, skip: 2, orderBy: 'createdAt_DESC' }, { prisma })
    assert.deepEqual(result, { count: 7, links: [{ id: 'third' }] })
  })
}
