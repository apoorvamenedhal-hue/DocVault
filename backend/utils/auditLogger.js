const prisma = require("../config/prisma");

async function logAction(userId, action, documentId = null) {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        documentId,
      },
    });
  } catch (error) {
    console.error("Audit Log Error:", error);
  }
}

module.exports = logAction;