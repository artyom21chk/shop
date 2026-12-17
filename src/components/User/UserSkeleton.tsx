import ContentLoader from "react-content-loader"

const UserSkeleton = () => {
  return (
    <ContentLoader viewBox="0 0 184 350" backgroundColor="#ccc">
    {/* Only SVG shapes */}    
    <rect x="0" y="0" rx="50" ry="50" width="90" height="90" />
    <rect x="0" y="118" rx="4" ry="4" width="160" height="14" />
    <rect x="0" y="145" rx="2" ry="2" width="105" height="8" />
    <rect x="0" y="210" rx="2" ry="2" width="107" height="11" />
    <rect x="0" y="269" rx="2" ry="2" width="107" height="11" />
    <rect x="0" y="326" rx="2" ry="2" width="107" height="11" />
  </ContentLoader>
  )
}

export default UserSkeleton