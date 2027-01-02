import releases from "./releases.json";

/** Un paquete publicado: cuánto ocupa y su suma SHA-256. */
interface Package { size: string; sum: string }

interface Release { version: string; date: string | null; isSigned: boolean; windows: Package | null; linux: Package | null }

export const SDK_REPOSITORY = "https://github.com/j-hernandez-dev/clrs-sdk";
export const EXTENSION_REPOSITORY = "https://github.com/j-hernandez-dev/clrs-kit-esp";
export const ISSUES = `${SDK_REPOSITORY}/issues`;

const EXTENSION = "j-hernandez-dev.clrs-kit-esp";
const describeExtension = ({ version, size, sum, isInMarketplace }: Package & { version: string; isInMarketplace: boolean }) => {
    const name = `clrs-kit-esp-${version}.vsix`;
    // Mientras el Marketplace no tenga esa versión, se instala desde su archivo.
    const link = isInMarketplace ? `https://marketplace.visualstudio.com/items?itemName=${EXTENSION}` : `${EXTENSION_REPOSITORY}/releases/download/v${version}/${name}`;

    return { version, size, sum, name, link, isInMarketplace, id: EXTENSION };
};

/** La versión de CLRS Kit Español que usa ese SDK. */
export const extension = describeExtension(releases.extension);

const { version, date, isSigned, windows, linux }: Release = releases.sdk;

const describe = (system: string, extension: string, found: Package | null) => {
    const folder = `clrs-sdk-${version}-${system}`;
    const name = `${folder}.${extension}`;

    return { folder, name, link: `${SDK_REPOSITORY}/releases/download/v${version}/${name}`, size: found?.size ?? "", sum: found?.sum ?? "" };
};

/** La versión del SDK que se descarga. Sin fecha, todavía no está publicada, y no se enlaza nada que no existe. */
export const sdk = {
    version, date,
    /** Si el instalador de Windows lleva firma digital. */
    isSigned,
    isPublished: date !== null && windows !== null && linux !== null,
    windows: describe("windows-x64", "exe", windows),
    linux: describe("linux-x64", "tar.gz", linux)
};
