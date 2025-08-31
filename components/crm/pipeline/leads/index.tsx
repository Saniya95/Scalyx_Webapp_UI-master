"use client"
import React, { useState } from 'react'

import TabsView from './tabsView';
import KanbanView from './kanbanView';

export type ViewMode = 'table' | 'kanban';

const Leads = () => {
    const [viewMode , setViewMode] = useState<ViewMode>('table');

    return (
        <div className='mt-2'>
            {
                viewMode === 'table'
                ?
                    <TabsView viewMode={viewMode} setViewMode={setViewMode} />
                :
                    viewMode === 'kanban'
                ?
                    <KanbanView viewMode={viewMode} setViewMode={setViewMode} />
                : 
                    ''
            }
        </div>
    )
}

export default Leads