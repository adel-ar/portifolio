export default (img) => {
    if (!img) return '';

    if (img.startsWith('/')) return img;

    if (/^https?:\/\//i.test(img)) return img;

    if (img.startsWith('images/')) return `/${img}`;

    return `/images/${img}`;
};
