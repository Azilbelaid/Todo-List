import React, { useState, useContext } from "react";
import { Image, View, Text, StyleSheet, Switch, Pressable, TextInput } from 'react-native';
import { updateTodoItem } from '../API/todo';
import { TokenContext } from '../Context/Context';

export default function TodoItem(props) {
    const { item, toggleDone, handDelete, setIsLoading } = props;
    const [isEditing, setIsEditing] = useState(false);
    const [newContent, setNewContent] = useState(item.content);
    const [token] = useContext(TokenContext);

    const handleToggle = () => {
        const newDone = !item.done;
        toggleDone(item.id, newDone); // Appel du parent pour mettre à jour
    };

    const handleEdit = () => {
        if (newContent.trim()) {
            updateTodoItem(item.id, newContent, token); // Appel à la fonction de mise à jour du parent
            setIsEditing(false); // Quitter le mode édition
            setIsLoading(true);
        } else {
            alert('Le contenu ne peut pas être vide');
        }
    };

    return (
        <View style={styles.content}>

            {isEditing ? (
                <View style={styles.content2}>
                    <TextInput
                        style={[styles.text_item, styles.input]}
                        value={newContent}
                        onChangeText={setNewContent}
                        onSubmitEditing={handleEdit}
                        autoFocus
                    />
                    <Pressable onPress={handleEdit} style={styles.saveButton}>
                        <Image source={require('../assets/fait.png')} style={styles.trashIcon} />
                    </Pressable>
                </View>
            ) : (
                <View style={styles.content2}>
                    <Switch
                        value={item.done}
                        onValueChange={handleToggle}
                        trackColor={{ false: "#767577", true: "#4e73df" }}
                        thumbColor={item.done ? "#ffffff" : "#f4f3f4"}
                    />
                    <Text
                        style={[styles.text_item, { textDecorationLine: item.done ? 'line-through' : 'none' }]}
                    >
                        {item.content}
                    </Text>

                    <View style={styles.buttonContainer}>
                        <Pressable onPress={() => setIsEditing(true)} style={styles.editIcon}>
                            <Image source={require('../assets/modification.png')} style={styles.trashIcon} />
                        </Pressable>

                        <Pressable onPress={() => handDelete(item.id)} style={styles.deleteIcon}>
                            <Image source={require('../assets/supprimer.png')} style={styles.trashIcon} />
                        </Pressable>
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        backgroundColor: '#cbe9f3d3', // Fond clair avec opacité
        borderRadius: 10, // Bordures arrondies
        padding: 10, // Espacement interne
        shadowColor: '#000000ff', // Ombre forte
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5, // Ombre pour la profondeur
    },
    content2: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    text_item: {
        marginLeft: 10,
        flex: 1,  // Permet de prendre tout l'espace disponible
        fontSize: 16, // Réduction de la taille pour plus de lisibilité
        color: '#03007A', // Texte en bleu
        fontWeight: "bold",
    },
    input: {
        fontSize: 16,
        height: 43,
        borderWidth: 1,
        borderColor: '#bbdcf1d3',
        backgroundColor: 'rgba(255, 255, 255, 0)',
        borderRadius: 8,
        width: '100%',
        fontSize: 16,
        shadowColor: '#3e4140ff',
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 2,

    },
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    deleteIcon: {
        padding: 5,
    },
    trashIcon: {
        height: 24,
        width: 24,
    },
    editIcon: {
        padding: 5,
    },
    editText: {
        color: '#4e73df',
        fontWeight: 'bold',
    },
    saveButton: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        backgroundColor: '#4e73df',
        borderRadius: 8,
        marginLeft: 10,
    },
    saveButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
