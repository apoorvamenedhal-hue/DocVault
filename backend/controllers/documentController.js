const logAction = require("../utils/auditLogger");
const prisma = require("../config/prisma");

exports.getDocuments = async (req, res) => {
  try {
    const documents = await prisma.document.findMany({
      where: {
        ownerId: req.user.id,
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({
      success: true,
      documents,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.uploadDocument = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    const document = await prisma.document.create({
      data: {
        title,
        description,
        fileName: req.file.filename,
        fileUrl: `/uploads/${req.file.filename}`,
        ownerId: req.user.id
      }
    });
    await logAction(
  req.user.id,
  "UPLOAD_DOCUMENT",
  document.id
);
    res.status(201).json({
      success: true,
      document
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.deleteDocument = async (req, res) => {
  try {
    const documentId = req.params.id;

    await prisma.document.delete({
      where: {
        id: documentId,
      },
    });

    // Audit Log
    await logAction(
      req.user.id,
      "DELETE_DOCUMENT",
      documentId
    );

    res.json({
      success: true,
      message: "Document deleted",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
exports.updateDocument = async (req, res) => {
  try {
    const { title, description } = req.body;

    // Find existing document
    const oldDocument = await prisma.document.findUnique({
      where: {
        id: req.params.id,
      },
    });

    if (!oldDocument) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    // Get latest version number
    const latestVersion = await prisma.documentVersion.findFirst({
      where: {
        documentId: oldDocument.id,
      },
      orderBy: {
        version: "desc",
      },
    });

    const versionNumber = latestVersion
      ? latestVersion.version + 1
      : 1;

    // Save current document as history
    await prisma.documentVersion.create({
      data: {
        documentId: oldDocument.id,
        title: oldDocument.title,
        description: oldDocument.description,
        fileName: oldDocument.fileName,
        fileUrl: oldDocument.fileUrl,
        version: versionNumber,
      },
    });

    // Update current document
    const updatedDocument = await prisma.document.update({
      where: {
        id: req.params.id,
      },
      data: {
        title,
        description,
      },
    });
    await logAction(
  req.user.id,
  "EDIT_DOCUMENT",
  updatedDocument.id
);
    res.json({
      success: true,
      document: updatedDocument,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};