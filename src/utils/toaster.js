import { toast } from "react-toastify";

/**
 * General-purpose toaster
 * @param {string} message - The text to display
 * @param {string} type - One of: "success", "error", "info", "warn"
 * @param {object} options - Extra options for customization
 */
export const showToast = (message, type = "info", autoCloseTime = 3000, hideProgressBar = false, options = {}) => {

    const config = {
        position: "top-right",
        autoClose: autoCloseTime,
        hideProgressBar,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: false,
        ...options,
    };

    switch (type) {
        case "success":
            toast.success(message, config);
            break;
        case "error":
            toast.error(message, config);
            break;
        case "warn":
            toast.warn(message, config);
            break;
        case "info":
        default:
            toast.info(message, config);
            break;
    }
};
