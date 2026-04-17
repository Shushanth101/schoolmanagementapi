import pool from "../config/db.js";

export const addSchool = async (req, res) => {
    const { name, address, latitude, longitude } = req.body;

    if (!name || !address || latitude === undefined || longitude === undefined) {
        return res.status(400).json({ message: "all fields are required" });
    }

    if (typeof latitude !== "number" || typeof longitude !== "number") {
        return res.status(400).json({ message: "latitude and longitude must be numbers" });
    }

    if (typeof name !== "string" || typeof address !== "string") {
        return res.status(400).json({ message: "name and address must be strings" });
    }

    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
        return res.status(400).json({ message: "invalid latitude or longitude" });
    }

    const sql = "INSERT INTO schools (name, address, latitude, longitude) VALUES ($1, $2, $3, $4) RETURNING id";

    try {
        const result = await pool.query(sql, [name, address, latitude, longitude]);
        return res.status(201).json({ message: "school added successfully", id: result.rows[0].id });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "internal server error" });
    }
};

// Helper function to calculate geographical distance using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const toRadians = degree => (degree * Math.PI) / 180;
    const R = 6371; // Earth's radius in km
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
};

export const getAllSchools = async (req, res) => {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
        return res.status(400).json({ message: "latitude and longitude are required query parameters" });
    }

    const userLat = parseFloat(latitude);
    const userLon = parseFloat(longitude);

    if (isNaN(userLat) || isNaN(userLon)) {
        return res.status(400).json({ message: "latitude and longitude must be valid numbers" });
    }

    const sql = "SELECT * FROM schools";

    try {
        const result = await pool.query(sql);

        const sortedResult = result.rows.map(school => {
            const distance = calculateDistance(userLat, userLon, school.latitude, school.longitude);
            return { ...school, distance };
        }).sort((a, b) => a.distance - b.distance);

        return res.status(200).json({ message: "schools fetched successfully", result: sortedResult });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "internal server error" });
    }
};