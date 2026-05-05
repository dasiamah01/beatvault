import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const parseIntOrUndefined = (value) => {
  if (value === undefined || value === null || value === "") return undefined;
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? undefined : parsed;
};

export const getSamples = async (req, res, next) => {
  try {
    const { genre, key, mood, search, minBpm, maxBpm } = req.query;

    const where = {
      ...(genre ? { genre: { equals: genre, mode: "insensitive" } } : {}),
      ...(key ? { musicalKey: { equals: key, mode: "insensitive" } } : {}),
      ...(mood ? { mood: { equals: mood, mode: "insensitive" } } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { notes: { contains: search, mode: "insensitive" } },
              { genre: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
      ...(minBpm || maxBpm
        ? {
            bpm: {
              ...(minBpm ? { gte: parseIntOrUndefined(minBpm) } : {}),
              ...(maxBpm ? { lte: parseIntOrUndefined(maxBpm) } : {}),
            },
          }
        : {}),
    };

    const samples = await prisma.sample.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(samples);
  } catch (error) {
    next(error);
  }
};

export const getSampleById = async (req, res, next) => {
  try {
    const sample = await prisma.sample.findUnique({
      where: { id: req.params.id },
    });

    if (!sample) {
      return res.status(404).json({ message: "Sample not found" });
    }

    res.status(200).json(sample);
  } catch (error) {
    next(error);
  }
};

export const createSample = async (req, res, next) => {
  try {
    const { name, bpm, musicalKey, genre, mood, notes } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Name is required" });
    }

    const newSample = await prisma.sample.create({
      data: {
        name: name.trim(),
        bpm: parseIntOrUndefined(bpm),
        musicalKey: musicalKey?.trim() || null,
        genre: genre?.trim() || null,
        mood: mood?.trim() || null,
        notes: notes?.trim() || null,
      },
    });

    res.status(201).json(newSample);
  } catch (error) {
    next(error);
  }
};

export const updateSample = async (req, res, next) => {
  try {
    const { name, bpm, musicalKey, genre, mood, notes } = req.body;

    const existing = await prisma.sample.findUnique({
      where: { id: req.params.id },
    });

    if (!existing) {
      return res.status(404).json({ message: "Sample not found" });
    }

    const updated = await prisma.sample.update({
      where: { id: req.params.id },
      data: {
        ...(name !== undefined ? { name: name.trim() } : {}),
        ...(bpm !== undefined ? { bpm: parseIntOrUndefined(bpm) } : {}),
        ...(musicalKey !== undefined ? { musicalKey: musicalKey?.trim() || null } : {}),
        ...(genre !== undefined ? { genre: genre?.trim() || null } : {}),
        ...(mood !== undefined ? { mood: mood?.trim() || null } : {}),
        ...(notes !== undefined ? { notes: notes?.trim() || null } : {}),
      },
    });

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteSample = async (req, res, next) => {
  try {
    const existing = await prisma.sample.findUnique({
      where: { id: req.params.id },
    });

    if (!existing) {
      return res.status(404).json({ message: "Sample not found" });
    }

    await prisma.sample.delete({ where: { id: req.params.id } });

    res.status(200).json({ message: "Sample deleted successfully" });
  } catch (error) {
    next(error);
  }
};
