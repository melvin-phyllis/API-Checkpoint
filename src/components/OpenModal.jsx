
const OpenModal = ({ user }) => {
    return (
        <>
            <input type="checkbox" id="my_modal_7" className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box w-11/12 max-w-5xl bg-base-100 p-0 overflow-hidden shadow-2xl rounded-2xl">
                    <div className="flex flex-col md:flex-row h-auto md:h-[600px]">

                        <div className="w-full md:w-5/12 h-64 md:h-full relative bg-base-200">
                            <img src="/fzferferfr.jpg" alt="User" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 md:hidden">
                                <h2 className="text-3xl font-bold text-white">{user?.username}</h2>
                            </div>
                        </div>


                        <div className="w-full md:w-7/12 p-8 flex flex-col overflow-y-auto bg-base-100">
                            <div className="hidden md:block mb-6">
                                <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">{user?.username}</h2>
                                <p className="text-base-content/60 text-lg">{user?.name}</p>
                            </div>

                            <div className="space-y-4 grow">

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="p-4 bg-base-200/50 rounded-xl border border-base-200">
                                        <span className="block text-xs font-bold uppercase tracking-wider text-base-content/50">Email</span>
                                        <span className="text-base font-semibold text-primary truncate block" title={user?.email}>{user?.email}</span>
                                    </div>
                                    <div className="p-4 bg-base-200/50 rounded-xl border border-base-200">
                                        <span className="block text-xs font-bold uppercase tracking-wider text-base-content/50">Phone</span>
                                        <span className="text-base font-semibold text-primary truncate block">{user?.phone}</span>
                                    </div>
                                    <div className="p-4 bg-base-200/50 rounded-xl border border-base-200 md:col-span-2">
                                        <span className="block text-xs font-bold uppercase tracking-wider text-base-content/50">Website</span>
                                        <a href={`http://${user?.website}`} target="_blank" rel="noreferrer" className="text-base font-semibold text-accent hover:underline truncate block">{user?.website}</a>
                                    </div>
                                </div>


                                <div className="join join-vertical w-full mt-6">
                                    <div className="collapse collapse-arrow join-item border border-base-300 bg-base-100">
                                        <input type="radio" name="my-accordion-4" defaultChecked />
                                        <div className="collapse-title text-lg font-medium flex items-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                                            </svg>
                                            Company
                                        </div>
                                        <div className="collapse-content">
                                            <div className="flex flex-col gap-2 pt-2">
                                                <p><span className="font-semibold text-base-content/70">Name:</span> {user?.company?.name}</p>
                                                <p><span className="font-semibold text-base-content/70">Catchphrase:</span> <span className="italic">{user?.company?.catchPhrase}</span></p>
                                                <p><span className="font-semibold text-base-content/70">BS:</span> {user?.company?.bs}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="collapse collapse-arrow join-item border border-base-300 bg-base-100">
                                        <input type="radio" name="my-accordion-4" />
                                        <div className="collapse-title text-lg font-medium flex items-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                            </svg>
                                            Address
                                        </div>
                                        <div className="collapse-content">
                                            <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2 text-sm">
                                                <p><span className="font-semibold text-base-content/70">Street:</span> {user?.address?.street}</p>
                                                <p><span className="font-semibold text-base-content/70">Suite:</span> {user?.address?.suite}</p>
                                                <p><span className="font-semibold text-base-content/70">City:</span> {user?.address?.city}</p>
                                                <p><span className="font-semibold text-base-content/70">Zip:</span> {user?.address?.zipcode}</p>
                                                <div className="col-span-2 mt-2 p-3 bg-base-200 rounded-lg flex justify-between items-center">
                                                    <span className="font-semibold text-base-content/70">Coordinates:</span>
                                                    <span className="font-mono text-xs">{user?.address?.geo?.lat}, {user?.address?.geo?.lng}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-action mt-8">

                                <label htmlFor="my_modal_7" className="btn btn-primary px-8">Close</label>
                            </div>
                        </div>
                    </div>
                </div>
                <label className="modal-backdrop bg-black/50 backdrop-blur-sm" htmlFor="my_modal_7">Close</label>
            </div>
        </>
    )
}

export default OpenModal
