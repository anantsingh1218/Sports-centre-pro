import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Pencil } from "lucide-react";
import AvatarWithText from "@/components/ui/avatar-with-text";
import { format } from "date-fns";

export type Registration = {
  id: number;
  student: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
  };
  sport: {
    id: number;
    name: string;
  };
  createdAt: string;
  paymentStatus: "paid" | "pending" | "unpaid";
};

interface RegistrationTableProps {
  registrations: Registration[];
  onView: (id: number) => void;
  onEdit: (id: number) => void;
}

export default function RegistrationTable({
  registrations,
  onView,
  onEdit,
}: RegistrationTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">Paid</Badge>;
      case "pending":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending</Badge>;
      case "unpaid":
        return <Badge variant="destructive">Unpaid</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="rounded-md border shadow-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">#</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Sport</TableHead>
              <TableHead>Registration Date</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {registrations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                  No registrations found
                </TableCell>
              </TableRow>
            ) : (
              registrations.map((registration, index) => (
                <TableRow key={registration.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <AvatarWithText
                      name={`${registration.student.firstName} ${registration.student.lastName}`}
                      subtitle={`ID: STU-${registration.student.id.toString().padStart(4, '0')}`}
                      avatarSize="sm"
                    />
                  </TableCell>
                  <TableCell>{registration.sport.name}</TableCell>
                  <TableCell>
                    {format(new Date(registration.createdAt), "MMM d, yyyy")}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(registration.paymentStatus)}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onView(registration.id)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(registration.id)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
