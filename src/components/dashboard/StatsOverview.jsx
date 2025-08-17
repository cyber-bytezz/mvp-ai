import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Package, DollarSign, TrendingUp, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function StatsOverview({ products }) {
    const stats = React.useMemo(() => {
        const totalProducts = products.length;
        const totalValue = products.reduce((sum, p) => sum + (p.price || 0), 0);
        const avgRating = products.length > 0 
            ? products.reduce((sum, p) => sum + (p.rating || 0), 0) / products.filter(p => p.rating > 0).length || 0
            : 0;
        const totalSavings = products.reduce((sum, p) => {
            const savings = (p.original_price || 0) - (p.price || 0);
            return sum + Math.max(savings, 0);
        }, 0);

        return {
            totalProducts,
            totalValue,
            avgRating,
            totalSavings
        };
    }, [products]);

    const statCards = [
        {
            title: "Total Products",
            value: stats.totalProducts.toLocaleString(),
            icon: Package,
            color: "from-blue-500 to-blue-600",
            bgColor: "bg-blue-50"
        },
        {
            title: "Total Value",
            value: `$${stats.totalValue.toFixed(2)}`,
            icon: DollarSign,
            color: "from-green-500 to-green-600",
            bgColor: "bg-green-50"
        },
        {
            title: "Average Rating",
            value: stats.avgRating > 0 ? stats.avgRating.toFixed(1) : "—",
            icon: Star,
            color: "from-amber-500 to-amber-600",
            bgColor: "bg-amber-50"
        },
        {
            title: "Total Savings",
            value: `$${stats.totalSavings.toFixed(2)}`,
            icon: TrendingUp,
            color: "from-purple-500 to-purple-600",
            bgColor: "bg-purple-50"
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => (
                <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                >
                    <Card className="relative overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                                    <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                                </div>
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                        <div className={`absolute bottom-0 right-0 w-32 h-32 ${stat.bgColor} rounded-full translate-x-12 translate-y-12 opacity-20`} />
                    </Card>
                </motion.div>
            ))}
        </div>
    );
}