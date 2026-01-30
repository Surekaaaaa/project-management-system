import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";

export default function BoardView({ tasks, onTaskClick, onAddTask, onStatusChange }) {
    const [isDragging, setIsDragging] = useState(false);

    const columns = [
        { id: "TODO", label: "To Do", dotClass: "todo" },
        { id: "IN-PROGRESS", label: "In Progress", dotClass: "in-progress" },
        { id: "COMPLETED", label: "Completed", dotClass: "completed" }
    ];

    const filterByStatus = (status) => {
        return tasks.filter(task => task.status === status);
    };

    const handleDragStart = () => {
        setIsDragging(true);
        document.body.classList.add('is-dragging');
    };

    const handleDragEnd = (result) => {
        setIsDragging(false);
        document.body.classList.remove('is-dragging');

        const { destination, source, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        if (destination.droppableId !== source.droppableId) {
            onStatusChange && onStatusChange(draggableId, destination.droppableId);
        }
    };

    return (
        <DragDropContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <div className={`kanban-board ${isDragging ? 'board-dragging' : ''}`}>
                {columns.map(column => (
                    <div key={column.id} className="kanban-column">
                        <div className="column-header">
                            <div className="column-title">
                                <span className={`column-dot ${column.dotClass}`}></span>
                                <span>{column.label}</span>
                            </div>
                            <button
                                className="column-add"
                                onClick={() => onAddTask && onAddTask(column.id)}
                            >
                                +
                            </button>
                        </div>

                        <Droppable droppableId={column.id}>
                            {(provided, snapshot) => (
                                <div
                                    className={`column-tasks ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                                    ref={provided.innerRef}
                                    {...provided.droppableProps}
                                >
                                    {filterByStatus(column.id).map((task, index) => (
                                        <Draggable
                                            key={task._id}
                                            draggableId={task._id}
                                            index={index}
                                        >
                                            {(provided, snapshot) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    {...provided.dragHandleProps}
                                                    className={`draggable-wrapper ${snapshot.isDragging ? 'dragging' : ''}`}
                                                >
                                                    <TaskCard
                                                        task={task}
                                                        onClick={onTaskClick}
                                                    />
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </div>
                ))}
            </div>
        </DragDropContext>
    );
}
