const prisma = require("../config/prisma");

exports.getVersions = async (req, res) => {
  try {
    const versions = await prisma.documentVersion.findMany({
      where: {
        documentId: req.params.id,
      },
      orderBy: {
        version: "desc",
      },
    });

    res.json({
      success: true,
      versions,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.restoreVersion = async (req, res) => {
  try {
    const version = await prisma.documentVersion.findUnique({
      where: {
        id: req.params.id,
      },
    });

    if (!version) {
      return res.status(404).json({
        success: false,
        message: "Version not found",
      });
    }

    await prisma.document.update({
      where: {
        id: version.documentId,
      },
      data: {
        title: version.title,
        description: version.description,
        fileName: version.fileName,
        fileUrl: version.fileUrl,
      },
    });

    res.json({
      success: true,
      message: "Version restored successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};