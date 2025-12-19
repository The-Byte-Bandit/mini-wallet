import { Layout } from '@/components/layout/Layout';
import { TransferForm } from '@/components/wallet/TransferForm';

const Transfer = () => {
  return (
    <Layout>
      <div className="max-w-md mx-auto space-y-6">
        {/* Page Header */}
        <header className="text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Move Money
          </h1>
          <p className="text-muted-foreground mt-1">
            Transfer funds between your accounts
          </p>
        </header>

        {/* Transfer Form Card */}
        <section className="wallet-card" aria-labelledby="transfer-form-heading">
          <h2 id="transfer-form-heading" className="sr-only">
            Transfer Form
          </h2>
          <TransferForm />
        </section>
      </div>
    </Layout>
  );
};

export default Transfer;
