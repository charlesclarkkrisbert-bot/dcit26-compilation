import React from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  ScrollView,
  Button,
  StyleSheet,
} from 'react-native';

const longText = `Call of Duty: Modern Warfare 4 is the next mainline Call of Duty game. It is developed by Infinity Ward and published by Activision. It was released on October 23, 2026 for PlayStation 5, Xbox Series X|S, PC (Battle.net, Steam, and Xbox on PC), and Nintendo Switch 2. It is not available on PlayStation 4 or Xbox One.

CAMPAIGN
The story starts on the Korean Peninsula, where North Korea launches a full-scale invasion that threatens to destabilize the world. The conflict spreads to cities such as New York, Paris, and Mumbai, and familiar characters like Ghost and Makarov appear in the story.

MULTIPLAYER
The game launched with 12 new 6v6 maps. Weapons react more naturally to movement, stance, and the environment. The movement system is heavier and more tactical than in Black Ops 7. There are also two Prestige paths: Classic Prestige and Regular Prestige.

DMZ
DMZ, the extraction mode first introduced in Modern Warfare II, returns as a full extraction experience.

WARZONE AND GAME PASS
Warzone integration comes after launch as part of Season 1. The game is not on Game Pass at launch, and it is planned to join Game Pass in Holiday 2027.

ABOUT CALL OF DUTY
Call of Duty is one of the best-selling video game franchises in the world. The first game came out in 2003 and was developed by Infinity Ward and published by Activision. The Modern Warfare series began in 2007 and moved the franchise to a modern-day setting.`;

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        <Image style={styles.image} source={require('../assets/mw4.jpg')} />

        <ScrollView style={styles.scroll}>
          <Text style={styles.text}>{longText}</Text>
        </ScrollView>

        <View style={styles.buttonWrapper}>
          <Button title="CLOSE" color="red" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 16,
  },
  scroll: {
    flex: 1,
    marginBottom: 16,
  },
  text: {
    fontSize: 14,
    textAlign: 'justify',
  },
  buttonWrapper: {
    width: 100,
  },
});
