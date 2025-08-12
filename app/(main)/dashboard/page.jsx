import { getDashboardData, getUserAccounts } from "@/action/dashboard";
import CreateAccountDrawer from "@/components/CreateAccountDrawer";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import React, { Suspense } from "react";
import AccountCard from "./_components/AccountCard";
import { getCurrentBudget } from "@/action/budget";
import BudgetProgress from "./_components/BudgetProgress";
import DashboardOverview from "./_components/DashboardOverview";

const Dashboard = async () => {
  const accounts = await getUserAccounts();
  const transactions = await getDashboardData();
  const defaultAccount = accounts?.find((account) => account.isDefault);
  //get budget for default account
  let budgetData = null;
  if (defaultAccount) {
    budgetData = await getCurrentBudget(defaultAccount.id);
  }

  return (
    <div className="space-y-8">
      {/* {Budget progress} */}
      {defaultAccount && (
        <BudgetProgress
          initialBudget={budgetData?.budget}
          currentExpenses={budgetData?.currentExpenses || 0} // manually adding expense 5000
        />
      )}
      {/* OverView */}
      <Suspense fallback="Loading Overview">
        <DashboardOverview
          accounts={accounts}
          transactions={transactions || []}
        />
      </Suspense>
      {/* {Account Grid} */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <CreateAccountDrawer>
          <Card className="hover:shadow-md transition-shadow cursor-pointer border-dashed">
            <CardContent
              className={
                "flex flex-col items-center justify-center text-muted-foreground h-full pt-5"
              }
            >
              <Plus className="h-10 w-10 mb-2" />
              <p className="text-sm font-medium">Add new Account</p>
            </CardContent>
          </Card>
        </CreateAccountDrawer>
        {accounts.length > 0 &&
          accounts.map((account) => {
            return <AccountCard key={account.id} account={account} />;
          })}
      </div>
    </div>
  );
};

export default Dashboard;
