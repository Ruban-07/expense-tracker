import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCategoriesStore } from "@/store/categories";
import { useExpensesStore } from "@/store/expenses";
import { useAuthStore } from "@/store/auth";
import { formatCurrency } from "@/utils/format";
import { DollarSign, PieChart, TrendingUp } from "lucide-react";

const Dashboard = () => {
  const { categories, fetchCategories } = useCategoriesStore();
  const { monthlySummary, fetchMonthlySummary } = useExpensesStore();
  const { user, logout } = useAuthStore();

  useEffect(() => {
    fetchCategories();
    fetchMonthlySummary();
  }, [fetchCategories, fetchMonthlySummary]);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-4">
            <h1 className="text-3xl font-bold">Welcome, {user?.name}</h1>
            <Link to="/categories" className="text-blue-500 hover:underline">
              Categories
            </Link>
            <Link to="/expenses" className="text-blue-500 hover:underline">
              Expenses
            </Link>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Logout
          </button>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow flex items-center space-x-4">
            <DollarSign className="w-8 h-8 text-green-500" />
            <div>
              <h2 className="text-xl font-semibold mb-2">Total Expenses</h2>
              <p className="text-3xl font-bold">
                {formatCurrency(monthlySummary?.total_expenses || 0)}
              </p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow flex items-center space-x-4">
            <PieChart className="w-8 h-8 text-blue-500" />
            <div>
              <h2 className="text-xl font-semibold mb-2">Categories</h2>
              <p className="text-3xl font-bold">{categories.length}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow flex items-center space-x-4">
            <TrendingUp className="w-8 h-8 text-purple-500" />
            <div>
              <h2 className="text-xl font-semibold mb-2">This Month</h2>
              <p className="text-3xl font-bold">
                {monthlySummary?.month || "N/A"}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2" />
            Category Breakdown
          </h2>
          <div className="space-y-2">
            {monthlySummary?.category_breakdown ? (
              Object.entries(monthlySummary.category_breakdown).map(
                ([name, amount]) => (
                  <div
                    key={name}
                    className="flex justify-between items-center p-2 bg-gray-50 rounded"
                  >
                    <span className="font-medium">{name}</span>
                    <span className="font-bold">{formatCurrency(amount)}</span>
                  </div>
                ),
              )
            ) : (
              <p className="text-gray-500">No data available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
