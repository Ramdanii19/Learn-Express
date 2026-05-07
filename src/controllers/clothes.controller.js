import Clothes from "../models/clothes.model.js";

export const createClothes = async (req, res) => {
  try {
    const clothes = await Clothes.create(req.body);

    res.status(201).json({
      message: "Success create clothes",
      data: clothes,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllClothes = async (req, res) => {
  try {
    const clothes = await Clothes.find();

    res.status(200).json({
      data: clothes,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getClothesById = async (req, res) => {
  try {
    const clothes = await Clothes.findById(req.params.id);

    if (!clothes) {
      return res.status(404).json({
        message: "Clothes not found",
      });
    }

    res.status(200).json({
      data: clothes,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateClothes = async (req, res) => {
  try {
    const clothes = await Clothes.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!clothes) {
      return res.status(404).json({
        message: "Clothes not found",
      });
    }

    res.status(200).json({
      message: "Update success",
      data: clothes,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteClothes = async (req, res) => {
  try {
    const clothes = await Clothes.findByIdAndDelete(req.params.id);

    if (!clothes) {
      return res.status(404).json({
        message: "Clothes not found",
      });
    }

    res.status(200).json({
      message: "Delete success",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};