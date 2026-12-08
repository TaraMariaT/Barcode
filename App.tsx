
import React, { useState } from 'react';
import { View, StyleSheet, Text, Button } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
    const [permission, requestPermission] = useCameraPermissions();
    const [barcode, setBarcode] = useState<string | null>(null);

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.message}>
                    The app needs permission to use the camera.
                </Text>

                <Button
                    title="Grant permission"
                    onPress={requestPermission}
                />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>EAN Barcode Scanner</Text>

            <CameraView
                style={styles.camera}
                facing="back"
                barcodeScannerSettings={{
                    barcodeTypes: ['ean13', 'ean8'],
                }}
                onBarcodeScanned={({ data }) => setBarcode(data)}
            />

            <Text style={styles.label}>Scanned barcode:</Text>

            <Text style={styles.result}>
                {barcode ?? 'Point the camera at a barcode'}
            </Text>

            <Button
                title="Scan again"
                onPress={() => setBarcode(null)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EAF2FA',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#34445A',
        marginBottom: 20,
    },
    camera: {
        width: '100%',
        height: 300,
        borderRadius: 12,
        overflow: 'hidden',
    },
    label: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 24,
        color: '#34445A',
    },
    result: {
        fontSize: 20,
        marginVertical: 16,
        color: '#343A40',
    },
    message: {
        fontSize: 16,
        marginBottom: 16,
        textAlign: 'center',
    },
});
