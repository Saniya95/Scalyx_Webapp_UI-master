import { Button } from '@/components/ui/button'
import { toAbsoluteUrl } from '@/lib/helpers'
import { DialogTitle } from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

interface HeaderProps {
    toggleFullscreen: () => void
    onClose: () => void
    isFullscreen: boolean
}

const Header = ({ toggleFullscreen, onClose, isFullscreen }: HeaderProps) => {
    return (
        <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold">Email</DialogTitle>
            <div className="flex items-center gap-1">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleFullscreen}
                    className="h-8 w-8 cursor-pointer"
                >
                    {
                        isFullscreen
                            ?
                            <Image
                                src={toAbsoluteUrl('/media/app/crm/minimize.svg')}
                                width={13}
                                height={13}
                                alt='Full Screen'
                            />
                            :
                            <Image
                                src={toAbsoluteUrl('/media/app/crm/maximize.svg')}
                                width={13}
                                height={13}
                                alt='Full Screen'
                            />
                    }
                </Button>
                <button
                    className="text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 rounded-lg p-1.5 focus:outline-none cursor-pointer"
                    aria-label="Close dialog"
                    onClick={() => onClose()}
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
        </div>
    )
}

export default Header