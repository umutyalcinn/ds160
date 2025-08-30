'use client'

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";

export default function Appointment() {

    const appointmentData = [
        {
            region: "US",
            date: new Date("2025-08-10"),
            state: "Booked",
        },
        {
            region: "US",
            date: new Date("2026-10-16"),
            state: "Booking",
        },
        {
            region: "Shengen",
            date: new Date("2026-04-24"),
            state: "Booking",
        },
    ];

    return (
        <>
            <div className="container h-full">
                <div className="flex gap-4">
                    <Link href={ '/dashboard/appointment/new' }><Button>New Appointment</Button></Link>
                </div>
                <div className="mt-8 w-full">
                    <Table className="w-full">
                        <TableCaption>My Appointments</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Visa Region</TableHead>
                                <TableHead>Visa Date</TableHead>
                                <TableHead>Current State</TableHead>
                                <TableHead>Details</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            { appointmentData.map((appointment) => (
                                <TableRow>
                                    <TableCell>{appointment.region}</TableCell>
                                    <TableCell>{appointment.date.toLocaleDateString()}</TableCell>
                                    <TableCell>{appointment.state}</TableCell>
                                    <TableCell><Button>Details</Button></TableCell>
                                </TableRow>
                            )) }
                        </TableBody>
                    </Table>
                </div>
            </div>
        </>
    );
}
