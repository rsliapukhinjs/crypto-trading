import * as RadixDialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import Button from "./Button";
import styles from "./Dialog.module.css";

type DialogProps = {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
  showClose?: boolean;
};

const Dialog = ({
  trigger,
  open,
  onOpenChange,
  title,
  children,
  showClose = true,
}: DialogProps) => (
  <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
    {trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}
    <RadixDialog.Portal>
      <RadixDialog.Overlay className={styles.overlay} />
      <RadixDialog.Content className={styles.content}>
        <div className={styles.header}>
          <RadixDialog.Title className={styles.title}>
            {title}
          </RadixDialog.Title>
          {showClose && (
            <RadixDialog.Close asChild>
              <Button variant="ghost" size="sm" className={styles.closeButton}>
                <Cross2Icon />
              </Button>
            </RadixDialog.Close>
          )}
        </div>
        <div className={styles.body}>{children}</div>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  </RadixDialog.Root>
);

export default Dialog;
