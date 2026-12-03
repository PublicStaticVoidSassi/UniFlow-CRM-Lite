import React, { createContext, useContext, useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { Portal } from "react-native-paper";

interface ConfirmState {
  isVisible: boolean;
  title: string;
  desc: string;
  onConfirm?: () => void;
}
interface InfoState {
  isVisible: boolean;
  title: string;
  desc: string;
}
interface ErrorState {
  isVisible: boolean;
  exception?: Error;
}

interface GlobalModalsContextType {
  showConfirmationDialogue: (
    title: string,
    desc: string,
    onConfirm: () => void,
  ) => void;
  showInfoDialogue: (title: string, desc: string) => void;
  showErrorDialogue: (exception: Error) => void;
}

const GlobalModalsContext = createContext<GlobalModalsContextType | undefined>(
  undefined,
);

export function GlobalModalsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [confirmState, setConfirmState] = useState<ConfirmState>({
    isVisible: false,
    title: "",
    desc: "",
  });
  const [infoState, setInfoState] = useState<InfoState>({
    isVisible: false,
    title: "",
    desc: "",
  });
  const [errorState, setErrorState] = useState<ErrorState>({
    isVisible: false,
    exception: undefined,
  });

  const showConfirmationDialogue = (
    title: string,
    desc: string,
    onConfirm: () => void,
  ) => {
    setConfirmState({
      isVisible: true,
      title,
      desc,
      onConfirm,
    });
  };

  const closeConfirm = () => {
    setConfirmState((prev) => ({ ...prev, isVisible: false }));
  };

  const showInfoDialogue = (title: string, desc: string) => {
    setInfoState({
      isVisible: true,
      title,
      desc,
    });
  };
  const closeInfo = () => {
    setInfoState((prev) => ({ ...prev, isVisible: false }));
  };

  const showErrorDialogue = (e: Error) => {
    setErrorState({
      isVisible: true,
      exception: e,
    });
  };
  const closeError = () => {
    setErrorState((prev) => ({ ...prev, isVisible: false }));
  };

  return (
    <GlobalModalsContext.Provider
      value={{
        showConfirmationDialogue,
        showInfoDialogue,
        showErrorDialogue,
      }}
    >
      {children}

      <Portal>
        <GlobalConfirmationModal
          isVisible={confirmState.isVisible}
          title={confirmState.title}
          desc={confirmState.desc}
          onClose={closeConfirm}
          onConfirm={() => {
            confirmState.onConfirm?.();
            closeConfirm();
          }}
        />
        <GlobalInfoModal
          isVisible={infoState.isVisible}
          title={infoState.title}
          desc={infoState.desc}
          onClose={closeInfo}
        />
        <GlobalErrorModal
          isVisible={errorState.isVisible}
          exception={errorState.exception}
          onClose={closeError}
        />
      </Portal>
    </GlobalModalsContext.Provider>
  );
}

export function useGlobalModals() {
  const context = useContext(GlobalModalsContext);
  if (!context) {
    throw new Error(
      "useGlobalModals must be used within a GlobalModalsProvider",
    );
  }
  return context;
}

function GlobalConfirmationModal({
  isVisible,
  title,
  desc,
  onClose,
  onConfirm,
}: {
  isVisible: boolean;
  title: string;
  desc: string;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 items-center justify-center bg-black/40 px-6">
        <View className="w-full max-w-sm rounded-2xl bg-white p-6">
          <Text className="text-lg font-bold text-gray-900">{title}</Text>

          <Text className="mt-2 text-sm text-gray-500">{desc}</Text>

          <View className="mt-6 flex-row justify-end gap-3">
            <Pressable
              onPress={onClose}
              className="rounded-lg bg-gray-100 px-4 py-3"
            >
              <Text className="font-semibold text-gray-700">No</Text>
            </Pressable>

            <Pressable
              onPress={onConfirm}
              className="rounded-lg bg-red-600 px-4 py-3"
            >
              <Text className="font-semibold text-white">Yes</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
function GlobalInfoModal({
  isVisible,
  title,
  desc,
  onClose,
}: {
  isVisible: boolean;
  title: string;
  desc: string;
  onClose: () => void;
}) {
  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 items-center justify-center bg-black/40 px-6">
        <View className="w-full max-w-sm rounded-2xl bg-white p-6">
          <Text className="text-lg font-bold text-gray-900">{title}</Text>

          <Text className="mt-2 text-sm text-gray-500">{desc}</Text>

          <View className="mt-6 flex-row justify-end gap-3">
            <Pressable
              onPress={onClose}
              className="rounded-lg bg-red-600 px-4 py-3"
            >
              <Text className="font-semibold text-white">OK</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function GlobalErrorModal({
  isVisible,
  exception,
  onClose,
}: {
  isVisible: boolean;
  exception?: Error;
  onClose: () => void;
}) {
  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 items-center justify-center bg-black/40 px-6">
        <View className="w-full max-w-sm rounded-2xl bg-white p-6">
          <Text className="text-lg font-bold text-gray-900">
            Something went wrong
          </Text>

          <Text className="mt-2 text-sm text-gray-500">
            {exception?.message}
          </Text>

          <View className="mt-6 flex-row justify-end gap-3">
            <Pressable
              onPress={onClose}
              className="rounded-lg bg-red-600 px-4 py-3"
            >
              <Text className="font-semibold text-white">OK</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
