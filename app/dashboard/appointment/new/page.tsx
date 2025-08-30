'use client'

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type visaType = "us" | "schengen" | "uk";
type plan = "basic" | "vip";

const formSchema = z.object({
    visaType: z.string(),
    beginDate: z.date(),
    endDate: z.date(),
});

export default function NewAppointment() {


    const form = useForm <z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            visaType: "us",
        }
    })

    return (
        <>
            <div className="w-full">
                <h2 className="text-4xl mb-4">New Appointment</h2>
                <Form {...form}>
                    <form>
                        <FormField
                            control={form.control}
                            name="visaType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Visa Region</FormLabel>
                                    <FormControl>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a visa region..."/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectItem value="us">US Visa</SelectItem>
                                                    <SelectItem value="schengen">Schengen Visa</SelectItem>
                                                    <SelectItem value="uk">United Kingom Visa</SelectItem>
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="beginDate"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Appointment Begin Date</FormLabel>
                                </FormItem>
                            )}
                        />
                    </form>
                </Form>
            </div>
        </>
    );
};
