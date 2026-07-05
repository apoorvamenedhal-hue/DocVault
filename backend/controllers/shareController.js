const prisma = require("../config/prisma");

exports.shareDocument = async (req, res) => {
  try {
    const { documentId, email, permission } = req.body;

    if (!documentId || !email || !permission) {
      return res.status(400).json({
        success: false,
        message: "Document ID, email and permission are required",
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        email: email.trim(),
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const document = await prisma.document.findUnique({
      where: {
        id: documentId,
      },
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const existingShare = await prisma.sharedDocument.findFirst({
      where: {
        documentId,
        userId: user.id,
      },
    });

    if (existingShare) {
      return res.status(400).json({
        success: false,
        message: "Document already shared with this user",
      });
    }

    const share = await prisma.sharedDocument.create({
      data: {
        documentId,
        userId: user.id,
        permission: permission === "EDIT" ? "EDIT" : "VIEW",
      },
    });

    res.status(201).json({
      success: true,
      message: "Document shared successfully",
      share,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};