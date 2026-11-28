import { View, Text, Pressable } from 'react-native';

const NotificationBadge = () => {
  return (
    <View className="absolute right-0 top-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
  );
};

function generateColor(name: string) {
  const abv = name.substring(0, 2).toUpperCase();

  const hash = [...abv].reduce(
    (acc, char) => acc * 31 + char.charCodeAt(0),
    0
  );

  const hue = Math.abs(hash) % 360;

  return {
    bgColor: `hsl(${hue}, 75%, 65%)`,
    textColor: '#ffffff',
  };
}

export const Pfp = (props: { name: string, hasNotifications?: boolean }) => {
  const words = props.name.trim().split(/\s+/);

  const abv =
    words.length > 1
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : props.name.substring(0, 2).toUpperCase();

  const { textColor, bgColor } = generateColor(abv);

  return (
    <Pressable
      style={{ backgroundColor: bgColor }}
      className="relative w-12 h-12 rounded-full items-center justify-center"
    >
      <Text style={{ color: textColor }} className="font-bold">
        {abv}
      </Text>
      {props.hasNotifications &&

        <NotificationBadge />
      }
    </Pressable>
  );
};
