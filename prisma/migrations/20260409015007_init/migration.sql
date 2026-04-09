-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Practice" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT,
    "scheme" TEXT NOT NULL,
    "articleId" TEXT NOT NULL,
    "duration" INTEGER NOT NULL,
    "totalChars" INTEGER NOT NULL,
    "correctChars" INTEGER NOT NULL,
    "errorChars" INTEGER NOT NULL,
    "accuracy" REAL NOT NULL,
    "wpm" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Practice_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MistakeRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT,
    "expected" TEXT NOT NULL,
    "actual" TEXT NOT NULL,
    "char" TEXT NOT NULL,
    "expectedInitial" TEXT NOT NULL,
    "expectedFinal" TEXT NOT NULL,
    "actualInitial" TEXT NOT NULL,
    "actualFinal" TEXT NOT NULL,
    "timestamp" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "MistakeRecord_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "Practice_userId_idx" ON "Practice"("userId");

-- CreateIndex
CREATE INDEX "Practice_createdAt_idx" ON "Practice"("createdAt");

-- CreateIndex
CREATE INDEX "MistakeRecord_userId_idx" ON "MistakeRecord"("userId");

-- CreateIndex
CREATE INDEX "MistakeRecord_expectedInitial_actualInitial_idx" ON "MistakeRecord"("expectedInitial", "actualInitial");

-- CreateIndex
CREATE INDEX "MistakeRecord_expectedFinal_actualFinal_idx" ON "MistakeRecord"("expectedFinal", "actualFinal");
