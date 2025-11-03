const paginate = async (model, query = {}, reqQuery = {}, options = {}) => {
  const { page = 1, limit = 10, sort = "-createdAt" } = reqQuery;

  const paginateOptions = {
    page: parseInt(page),
    limit: parseInt(limit),
    sort,
    ...options,
  };
  try {
    const result = await model.paginate(query, paginateOptions);
    return {
        data: result.docs,
        prevPage: result.prevPage,
        nextPage : result.nextPage,
        hasNextPage: result.hasNextPage,
        hasPrevPage: result.hasPrevPage,
        currentPage : result.currentPage,
        counter : result.counter,
        limit : result.limit,
        totalDocs: result.totalDocs,
        totalPages: result.totalPages,
    };
  } catch (err) {

    res.status(404).send(err.message);
  }
};
module.exports = paginate
