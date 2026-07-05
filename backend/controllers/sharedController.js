const prisma = require("../config/prisma");

exports.getSharedDocuments = async (req, res) => {
  try {
    const shared = await prisma.sharedDocument.findMany({
      where: {
        userId: req.user.id,
      },
      include: {
        document: {
          include: {
            owner: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({
      success: true,
      documents: shared,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};