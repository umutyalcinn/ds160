import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

export default function DashboardLayout({ children } : { children: ReactNode }) {
    return (
        <>
            <div className="h-full flex w-full">
                <div className="w-80 py-8 px-12 bg-gray-400 flex flex-col gap-4">
                    <div className="text-center">
                        <a href="/dashboard/appointment">
                            <Button className="w-full">My Appointments</Button>
                        </a>
                    </div>
                    <div className="text-center">
                        <Button className="w-full">Menü-1</Button>
                    </div>
                    <div className="text-center">
                        <Button className="w-full">Menü-1</Button>
                    </div>
                    <div className="text-center">
                        <Button className="w-full">Menü-1</Button>
                    </div>
                </div>
                <div className="p-8 w-full">
                    { children }
                </div>
            </div>
        </>
    );
}
