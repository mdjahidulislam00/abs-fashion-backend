// src/controllers/userController.js
export const getUsers = (req, res) => {
  res.status(200).json({
    success: true,
    message: "User list fetched successfully",
    data: [{ id: 1, name: "John Doe" }],
  });
};
