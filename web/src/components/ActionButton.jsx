import { Icon } from "@iconify/react";

const ActionButton = ({
  onCancel,
  onSubmit,
  submitLabel = "Submitting...",
  isPending = false,
  thirdButton = false,
  thirdButtonAction,
  thirdButtonLabel,
  submitButtonName = "Submit",
  hideCancel = false,
  cancelLabel = "Cancel",
}) => {
  return (
    <div className="flex justify-end gap-4 mt-2">

      {!hideCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="bg-red-400 text-white text-sm font-medium py-2 px-4 rounded"
        >
          {cancelLabel}
        </button>
      )}

      <button
        type="submit"
        disabled={isPending}
        onClick={!isPending ? onSubmit : undefined}
        className="bg-light-blue-500 text-white font-semibold py-2 text-sm px-4 rounded flex items-center gap-1 disabled:opacity-50"
      >
        {isPending ? (
          <>
            <Icon
              icon="icon-park-outline:loading-one"
              className="size-5 animate-spin"
            />
            {submitLabel}
          </>
        ) : (
          submitButtonName
        )}
      </button>

      {thirdButton && (
        <button
          type="button"
          disabled={isPending}
          onClick={thirdButtonAction}
          className="bg-primary text-white font-medium py-2 text-sm px-4 rounded flex items-center gap-1"
        >
          <Icon
            icon="material-symbols:print-outline"
            className="size-5"
          />
          {thirdButtonLabel}
        </button>
      )}

    </div>
  );
};
export default ActionButton;