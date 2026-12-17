import ContentLoader from "react-content-loader"

const PerProductSkeleton = () => {
    return (
        <ContentLoader viewBox="0 0 710 323" backgroundColor="#ccc">
            <rect x="0" y="0" rx="10" ry="10" width="38" height="38" />
            <rect x="79" y="4" rx="3" ry="3" width="250" height="26" />
            <rect x="564" y="0" rx="29" ry="29" width="143" height="43" />
            <rect x="0" y="75" rx="18" ry="18" width="323" height="248" />
            <rect x="372" y="81" rx="3" ry="3" width="201" height="14" />
            <rect x="372" y="131" rx="3" ry="3" width="201" height="14" />
            <rect x="372" y="183" rx="3" ry="3" width="201" height="10" />
            <rect x="372" y="201" rx="3" ry="3" width="113" height="10" />
        </ContentLoader>
    )
}

export default PerProductSkeleton