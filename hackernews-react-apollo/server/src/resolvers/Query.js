async function feed(parent, args, context) {
  // Count all matching links, then apply pagination only to the result list.
  const where = args.filter
    ? { OR: [{ description_contains: args.filter }, { url_contains: args.filter }] }
    : {}
  const count = await context.prisma.linksConnection({ where }).aggregate().count()
  const links = await context.prisma.links({
    where,
    skip: args.skip,
    first: args.first,
    orderBy: args.orderBy,
  })
  return { count, links }
}

module.exports = {
  info: () => 'Link-sharing GraphQL sample',
  feed,
}
