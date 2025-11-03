const categoryModel = require("../models/category");
const newsModel = require("../models/news");
const settingModel = require("../models/setting");
const NodeCache = require('node-cache')

const loadCommonData = async (req, res, next) => {
  try {
    const setting = await settingModel.findOne();

    const latestNews = await newsModel
      .find()
      .populate("category", { name: 1, slug: 1 })
      .populate("author", "username")
      .sort({ createdAt: -1 })
      .limit(5);

    const categoriesInUse = await newsModel.distinct("category");
    const categories = await categoryModel.find({
      _id: { $in: categoriesInUse },
    });

    res.locals.setting = setting
    res.locals.latestNews = latestNews
    res.locals.categories = categories
    next()
  } catch (err) {
    next(err)    
  }
};
module.exports = loadCommonData
