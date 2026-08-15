import productModel from "../models/product.model.js";

const escapeRegex = (string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export async function searchProducts(req, res) {
    const { q } = req.query;

    if (!q || q.trim() === '') {
        return res.status(400).json({
            message: "Search query is required",
            success: false
        });
    }

    try {
        const products = await productModel.find({
            $or: [
                {
                    name: {
                        $regex: escapeRegex(q),
                        $options: 'i'
                    }
                },
                {
                    description: {
                        $regex: escapeRegex(q),
                        $options: 'i'
                    }
                }
            ]
        });

        return res.status(200).json({
            message: "Products fetched successfully",
            success: true,
            products
        });

    } catch (err) {
        console.error("searchProducts error:", err);

        return res.status(500).json({
            message: "Something went wrong",
            success: false
        });
    }
}