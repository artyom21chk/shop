import ContentLoader from "react-content-loader"

const ProductSkeleton = () => {
    return (
        <ContentLoader viewBox="0 0 323 247" backgroundColor="#ccc">
            <rect x="0" y="0" rx="18" ry="18" width="323" height="165" />
            <rect x="13" y="191" rx="3" ry="3" width="150" height="14" />
            <rect x="13" y="218" rx="3" ry="3" width="297" height="11" />
        </ContentLoader>
    )
}

export default ProductSkeleton