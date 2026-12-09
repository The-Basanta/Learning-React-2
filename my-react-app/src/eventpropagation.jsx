export const EventPropagation = () => {
    const handleGrandParentClick = (e) => {
        alert("Grandparent button clicked!");
    }
    
    const handleParentCClick = (e) => {
        alert("Parent button clicked!");
    }

    const handleGrandChildClick = (e) => {
        alert("Grandchild button clicked!");
    }

    return (
        <div onclick={handleGrandParentClick}>GrandParent
        <div onclick={handleParentChild}>Parent
        <div onclick={handleGrandChildClick}>GrandChild
        </div>    
        </div>
        </div>
    )
}
export default EventPropagation;    