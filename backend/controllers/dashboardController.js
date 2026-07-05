const prisma = require("../config/prisma");

exports.getDashboard = async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();

    const totalDocuments = await prisma.document.count();

    const totalShared = await prisma.sharedDocument.count();

    const totalVersions = await prisma.documentVersion.count();

    res.json({
      success: true,
      totalUsers,
      totalDocuments,
      totalShared,
      totalVersions,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};