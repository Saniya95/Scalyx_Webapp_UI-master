"use client";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

interface EmailFooterProps {
    includeProducts: boolean;
    onIncludeProductsChange: (include: boolean) => void;
    onClose: () => void;
    onSend: () => void;
}

const EmailFooter = ({ 
    includeProducts, 
    onIncludeProductsChange, 
    onClose, 
    onSend 
}: EmailFooterProps) => {
    return (
        <div className="flex items-center justify-between p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
                <Switch
                    id="include-products"
                    checked={includeProducts}
                    onCheckedChange={onIncludeProductsChange}
                    size='sm'
                />
                <label htmlFor="include-products" className="text-sm text-gray-700">
                    Include Suggested Products to Email
                </label>
            </div>
            <div className="flex items-center space-x-4">
                <Button
                    variant='outline'
                    className='py-5 px-10 border-black cursor-pointer'
                    onClick={onClose}
                >
                    Close
                </Button>
                <Button
                    className='py-5 px-10 cursor-pointer'
                    onClick={onSend}
                >
                    Send Email
                </Button>
            </div>
        </div>
    );
};

export default EmailFooter;