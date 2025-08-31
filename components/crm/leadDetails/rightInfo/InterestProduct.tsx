import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';

interface InterestProductProps {
    editMode: boolean;
}

const InterestProduct = ({ editMode }: InterestProductProps) => {
    const [description, setDescription] = useState(
        "Yellow gold ring, size 7, with a total carat weight around 2. Something elegant but not too flashy"
    );

    return (
        <div className=''>
            <div className='flex items-center justify-between text-sm'>
                <h6 className='font-semibold'>Interest Product</h6>
            </div>
            
            <div className='mt-4 text-sm text-gray-500'>
                {editMode ? (
                    <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="min-h-[80px] p-2 text-sm border rounded-md outline-none resize-none text-gray-500"
                        placeholder="Enter product description..."
                    />
                ) : (
                    <p>{description}</p>
                )}
            </div>
            
            <div className="grid grid-cols-2 gap-4 justify-between mt-6 text-sm">
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Product Type:</span>
                    <span className='text-[13px] text-gray-500'>Ring</span>
                </div>
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Average Time to Sell:</span>
                    <span className='text-[13px] text-gray-500'>7 days</span>
                </div>
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Product Price:</span>
                    <span className='text-[13px] text-gray-500'>$2,899.00</span>
                </div>
                <div className="flex items-center gap-1">
                    <span className="font-semibold">Propose Discount:</span>
                    <span className='text-[13px] text-gray-500'>$2,830.00</span>
                </div>
            </div>
        </div>
    );
};

export default InterestProduct;