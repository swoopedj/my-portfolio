import React, { useState } from 'react';

const Tabs = ({ tabsData }) => {
    const [activeTab, setActiveTab] = useState(tabsData[0].id)

    return (
        <div>
            <div className="flex, border-b border-gray-200">
                {tabsData.map((tab) => {
                    <button
                        key={tab.id}
                        className={`py-2 px-4 text-sm font-medium focus:outline-none`}
                    >

                    </button>
                })}
            </div>
        </div>
    )
}

export default Tabs;