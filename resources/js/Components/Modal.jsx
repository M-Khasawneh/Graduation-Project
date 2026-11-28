import { Dialog } from '@headlessui/react';

export default function Modal({ children, label, onClose, show }) {
    return (
        <Dialog open={show} onClose={onClose} aria-label={label} className="relative z-50">
            <div className="fixed inset-0 bg-gray-500/75" aria-hidden="true" />
            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    <Dialog.Panel className="w-full max-w-lg rounded-lg bg-white shadow-xl">
                        {children}
                    </Dialog.Panel>
                </div>
            </div>
        </Dialog>
    );
}
