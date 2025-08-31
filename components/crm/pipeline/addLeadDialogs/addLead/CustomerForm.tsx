import { useAddLeadContext } from "@/components/crm/context/useAddLeadContext";
import { Input } from "@/components/ui/input";
import { Pencil , UserRoundPlus, X } from "lucide-react";

const CustomerForm = () => {
    const { form, setForm, setActiveDialog , setDialogMode } = useAddLeadContext();
    const user = form.user;

    const updateUser = <K extends keyof typeof form.user>(
        key: K,
        value: typeof form.user[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            user: {
                ...prev.user,
                [key]: value,
            },
        }));
    };

    return (
        <div className="bg-white p-3 rounded-xl border">
            <div className="flex justify-between items-center mb-2">
                <div>
                    <Input
                        placeholder="Enter Customer Name"
                        value={user?.name}
                        onChange={(e) => updateUser("name", e.target.value)}
                        className="w-fit border-none outline-none shadow-none focus-visible:ring-0 focus-visible:outline-none bg-transparent placeholder:text-blue-900 placeholder:underline p-0 underline placeholder:text-sm text-sm"
                    />
                </div>
                {form.isUserSelectedFromDialog ? (
                    <div className="flex items-center gap-3">
                        <Pencil
                        onClick={() => {
                            setDialogMode('edit');
                            setActiveDialog('add-customer');
                        }}
                        size={15}
                        className="cursor-pointer"
                        />
                        <X
                            size={20}
                            className="cursor-pointer"
                            onClick={() =>
                                setForm((prev) => ({
                                    ...prev,
                                    user: { name: "", email: "", phone: "", loyaltyNumber: "" },
                                    isUserSelectedFromDialog: false
                                }))
                            }
                        />
                    </div>
                ) : (
                    <button
                        className="w-8 h-8 rounded-full border bg-white shadow-xs flex items-center justify-center"
                        onClick={() => setActiveDialog('add-customer')}
                    >
                        <UserRoundPlus size={16} className="cursor-pointer" />
                    </button>
                )
                }

            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                    <label>Email</label>
                    <Input
                        value={user?.email}
                        placeholder="Enter Email"
                        onChange={(e) => updateUser("email", e.target.value)}
                        className="w-fit border-none outline-none shadow-none focus-visible:ring-0 focus-visible:outline-none bg-transparent  placeholder:underline p-0 underline placeholder:text-sm text-sm"
                    />
                </div>
                <div>
                    <label>Phone</label>
                    <Input
                        value={user?.phone}
                        placeholder="Enter Phone"
                        onChange={(e) => updateUser("phone", e.target.value)}
                        className="w-fit border-none outline-none shadow-none focus-visible:ring-0 focus-visible:outline-none bg-transparent  placeholder:underline p-0 underline placeholder:text-sm text-sm"
                    />
                </div>
                <div>
                    <label>Loyalty Number</label>
                    <Input
                        value={user?.loyaltyNumber}
                        placeholder="Enter Loyalty Number"
                        onChange={(e) => updateUser("loyaltyNumber", e.target.value)}
                        className="w-fit border-none outline-none shadow-none focus-visible:ring-0 focus-visible:outline-none bg-transparent  placeholder:underline p-0 underline placeholder:text-sm text-sm"
                    />
                </div>
            </div>
        </div>
    );
};

export default CustomerForm;
