export async function request(path, body) {
    const response = await fetch(`/api/${path}`, {
        method: body ? "POST" : "GET",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            Object.values(result.errors ?? {})
                .flat()
                .join(" ") ||
                result.message ||
                "Permintaan gagal diproses.",
        );
    }

    return result;
}

export function download(content, filename, type) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const formatTime = (value) =>
    value.toLocaleString("id-ID", {
        minimumFractionDigits: 6,
        maximumFractionDigits: 6,
    });

export const formatDate = (value) =>
    new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(`${value}T00:00:00Z`));
