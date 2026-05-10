import type { Metadata } from "next";
import "./customers.css";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/FormField";

export const metadata: Metadata = {
  title: "Customers — AUM Sol Corp PMS",
  description: "Manage customer records and profiles",
  robots: { index: false, follow: false },
};

export default function CustomersPage() {
  // Mock data - replace with real API calls
  const customers = [
    {
      id: "CUS-001",
      name: "Ravi Krishnan",
      type: "TENANT" as const,
      email: "ravi@example.com",
      phone: "+91 9876543210",
      createdAt: "2024-01-15",
    },
    {
      id: "CUS-002",
      name: "Priya Sundaram",
      type: "OWNER" as const,
      email: "priya@example.com",
      phone: "+91 9876543211",
      createdAt: "2024-01-20",
    },
    {
      id: "CUS-003",
      name: "Aarav Mehta",
      type: "TENANT" as const,
      email: "aarav@example.com",
      phone: "+91 9876543212",
      createdAt: "2024-01-25",
    },
  ];

  return (
    <div className="customers-page">
      <div className="page-header">
        <div>
          <h1>Customers</h1>
          <p>Manage customer records and profiles</p>
        </div>
        <Button variant="primary">
          <a href="/customers/new">Add Customer</a>
        </Button>
      </div>

      <Card className="customers-filters">
        <div className="filters-grid">
          <Input
            label="Search"
            placeholder="Search by name, email, or phone"
            type="search"
          />
          <div className="filter-group">
            <label>Type</label>
            <select>
              <option value="">All Types</option>
              <option value="TENANT">Tenant</option>
              <option value="OWNER">Owner</option>
            </select>
          </div>
        </div>
      </Card>

      <Card>
        <CardTitle>Customer List</CardTitle>
        <div className="customers-table">
          <div className="table-header">
            <div>ID</div>
            <div>Name</div>
            <div>Type</div>
            <div>Email</div>
            <div>Phone</div>
            <div>Created</div>
            <div>Actions</div>
          </div>
          {customers.map((customer) => (
            <div key={customer.id} className="table-row">
              <div>{customer.id}</div>
              <div>{customer.name}</div>
              <div>
                <Badge status={customer.type === 'TENANT' ? 'active' : 'completed'}>
                  {customer.type}
                </Badge>
              </div>
              <div>{customer.email}</div>
              <div>{customer.phone}</div>
              <div>{customer.createdAt}</div>
              <div className="actions">
                <Button variant="outline" size="sm">
                  <a href={`/customers/${customer.id}`}>View</a>
                </Button>
                <Button variant="outline" size="sm">
                  <a href={`/customers/${customer.id}/edit`}>Edit</a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
