import React, { Dispatch, SetStateAction } from 'react'
import SearchBar from '../Searchbar'
import KanbanLeadBoard from './KanbanLeadBoard'
import { ViewMode } from '..'


interface KanbanViewProps {
    viewMode : ViewMode
    setViewMode : Dispatch<SetStateAction<ViewMode>>
}

const KanbanView = ({ viewMode , setViewMode } : KanbanViewProps) => {
    return (
        <div className="w-full bg-white p-4 mt-1 shadow-sm rounded-md">
            <SearchBar viewMode={viewMode} setViewMode={setViewMode} />
            <KanbanLeadBoard />
        </div>
    )
}

export default KanbanView