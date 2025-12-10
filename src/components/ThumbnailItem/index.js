// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {isActive, setActiveThumbId, imageDetails} = props
  const {thumbnailUrl, thumbnailAltText, id} = imageDetails
  const thumbnailclassName = isActive ? `thumbnail active` : `thumbnail`

  const onActiveThumbnail = () => {
    setActiveThumbId(id)
  }
  return (
    <li className="thumb-list-item">
      <button
        type="button"
        className="thumbnailButton"
        onClick={onActiveThumbnail}
      >
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={thumbnailclassName}
          data-testid={`thumbnail${id}`}
        />
      </button>
    </li>
  )
}
export default ThumbnailItem
