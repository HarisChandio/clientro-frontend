import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Badge, Button } from '../common/Button';

interface Client {
  id: string;
  name: string;
  email: string;
  avatar: string;
  company: string;
  industry: string;
  projects: number;
  income: string;
  monthlyIncome: string;
  tasksPending: number;
  status: 'Active' | 'Completed' | 'In Progress';
}

interface ClientTableProps {
  clients: Client[];
  className?: string;
}

const ClientTable: React.FC<ClientTableProps> = ({ clients, className = '' }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'green';
      case 'Completed': return 'gray';
      case 'In Progress': return 'yellow';
      default: return 'blue';
    }
  };

  const getTasksColor = (count: number) => {
    if (count === 0) return 'green';
    if (count <= 5) return 'yellow';
    return 'red';
  };

  return (
    <section className={`mb-8 ${className}`}>
      <div className="bg-navy-800 border border-navy-700 rounded-xl">
        <div className="p-6 border-b border-navy-700">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Recent Clients</h3>
              <p className="text-navy-300 text-sm">Overview of your client relationships and project status</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="secondary" icon="filter">
                Filter
              </Button>
              <Button variant="primary" icon="download">
                Export
              </Button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-navy-700">
                <th className="text-left py-4 px-6 text-navy-300 font-medium text-sm">Client Name</th>
                <th className="text-left py-4 px-6 text-navy-300 font-medium text-sm">Company</th>
                <th className="text-center py-4 px-6 text-navy-300 font-medium text-sm">Projects</th>
                <th className="text-right py-4 px-6 text-navy-300 font-medium text-sm">Income</th>
                <th className="text-center py-4 px-6 text-navy-300 font-medium text-sm">Tasks Pending</th>
                <th className="text-center py-4 px-6 text-navy-300 font-medium text-sm">Status</th>
                <th className="text-center py-4 px-6 text-navy-300 font-medium text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client, index) => (
                <tr key={client.id} className="border-b border-navy-700 hover:bg-navy-750 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <img
                        src={client.avatar}
                        alt={client.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <div className="text-white font-medium">{client.name}</div>
                        <div className="text-navy-300 text-sm">{client.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-white">{client.company}</div>
                    <div className="text-navy-300 text-sm">{client.industry}</div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Badge color="blue" text={client.projects.toString()} />
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="text-white font-semibold">{client.income}</div>
                    <div className="text-green-400 text-sm">{client.monthlyIncome}</div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Badge
                      color={getTasksColor(client.tasksPending)}
                      text={client.tasksPending.toString()}
                    />
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Badge
                      color={getStatusColor(client.status)}
                      text={client.status}
                      size="md"
                    />
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <button className="p-2 text-navy-300 hover:text-blue-400 transition-colors">
                        <FontAwesomeIcon icon="eye" />
                      </button>
                      <button className="p-2 text-navy-300 hover:text-green-400 transition-colors">
                        <FontAwesomeIcon icon="edit" />
                      </button>
                      <button className="p-2 text-navy-300 hover:text-red-400 transition-colors">
                        <FontAwesomeIcon icon="ellipsis-v" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-navy-700">
          <div className="flex items-center justify-between">
            <p className="text-navy-300 text-sm">Showing {clients.length} of {clients.length} clients</p>
            <div className="flex items-center space-x-2">
              <Button variant="secondary" size="sm">Previous</Button>
              <Button variant="primary" size="sm">1</Button>
              <Button variant="secondary" size="sm">2</Button>
              <Button variant="secondary" size="sm">3</Button>
              <Button variant="secondary" size="sm">Next</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientTable;