import React, { useCallback, useEffect, useState } from 'react';
import { useWindowDimensions, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Card, TextInput as Input, Text } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import { theme } from '@core/theme';

import ButtonCustom from '@components/form/ButtonCustom';
import TextInput from '@components/form/TextInput';

import { formatPrice } from '@core/utils/format';
import { Fonts } from '@core/constants/fontsContans';
import { StackParams } from '@core/navigation';
import { Product } from '@core/interfaces/products.interfaces';
import { ReduxState } from '@core/interfaces/redux.interfaces';
import { addItemToCart, removeItemFromCart } from '@core/root-store/actions/cart.action';
import { showAlert } from '@core/root-store/actions/util.action';

interface Props extends NativeStackScreenProps<StackParams> { item: Product, admin?: boolean }

export const ProductCard = ({ item, admin = false, navigation }: Props) => {
    // Dimensiones reactivas a la orientación/densidad
    const { width } = useWindowDimensions();

    // REDUX - DISPACH ACTION.
    const dispatch = useDispatch();

    const { cartProd } = useSelector(({ cart }: ReduxState) => ({
        cartProd: cart.items
    }), shallowEqual);

    // Estado local para manejar la cantidad del producto
    const [quantity, setQuantity] = useState<number>(1);
    const [productInCart, setProductInCart] = useState<boolean>(false);

    const getStockStyle = () => {
        if (item.stock < 10) return styles.lowStock;
        return styles.outOfStock;
    };

    /**
     * MANEJADOR DEL PRODUCTO
     */
    const handleQuantityChange = useCallback((newQuantity: number) => {
        if (newQuantity >= 1) {
            setQuantity(newQuantity);
            // MODIFICAR PRODUCTO.
            dispatch(addItemToCart({ ...item, quantity: newQuantity }));
        }
        // SI LLEGA A CERO, ELIMINA EL PRODUCTO
        if (newQuantity === 0) {
            // REMOVER PRODUCTO.
            dispatch(removeItemFromCart(item.id));
        }
    }, [dispatch, item]);

    /**
     * ADICIONAR PRODUCTO
     */
    const handleAddToCart = useCallback(() => {
        // Obtener el/los seller(s) actuales en el carrito
        const sellersInCart = Array.isArray(cartProd)
            ? Array.from(new Set(cartProd.map(p => p.seller).filter(Boolean)))
            : [];
        // Tomar el primer seller como el actual
        const currentSeller = sellersInCart[0] ?? null;

        // Si el carrito está vacío o coincide el seller → agregar
        if (sellersInCart.length === 0 || currentSeller === item.seller) {
            dispatch(addItemToCart({ ...item, quantity }));
        } else {
            dispatch(showAlert({
                show: true,
                message: 'No puedes agregar productos de diferentes vendedores. Vacía el carrito antes de agregar este producto.',
                type: 'error'
            }));
        }
    }, [cartProd, dispatch, item, quantity]);

    useEffect(() => {
        if (item && item.id && cartProd) {
            // Comprobar si el producto ya está en el carrito.
            const productFound = cartProd.find(product => product.id === item.id);
            if (productFound) {
                setProductInCart(true);
                setQuantity(productFound.quantity);
            } else {
                setProductInCart(false);
            }
        }
    }, [cartProd, item.id]);

    return (
        <Card style={styles.card}>
            <View style={styles.containerImg}>
                <TouchableOpacity
                    onPress={() => {
                        navigation.navigate('product', { id: item.id });
                    }}
                >
                    <Image
                        source={{ uri: item.image }}
                        style={styles.imageProd}
                        resizeMode="cover"
                    />
                </TouchableOpacity>
            </View>

            <Card.Content style={styles.containerProd}>
                <Text
                    style={{
                        fontSize: 12,
                        fontFamily: Fonts.ManropeRegular,
                        color: theme.colors.custom_grey,
                        marginBottom: 4
                    }}
                    numberOfLines={1}
                >
                    {item.vendedor}
                </Text>

                <TouchableOpacity
                    onPress={() => {
                        navigation.navigate('product', { id: item.id });
                    }}
                >
                    <Text style={styles.nameProd} numberOfLines={1}>
                        {item.name}
                    </Text>
                </TouchableOpacity>

                <View style={{ flexDirection: 'row', marginVertical: 2, alignItems: 'flex-end' }}>
                    <Text style={styles.price}>
                        {formatPrice(item.price)}
                    </Text>
                    <Text style={styles.unidad}>
                        / {item.um}
                    </Text>
                </View>

                <View style={styles.containerRac}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Icon
                            key={star}
                            name={star <= item.rating ? 'star' : 'star-outline'}
                            size={16}
                            color={star <= item.rating ? theme.colors.custom_grey : '#E6E6E6'}
                            style={styles.star}
                        />
                    ))}
                </View>

                <Text style={[styles.stockText, getStockStyle()]}>
                    {item.disponible}
                </Text>
            </Card.Content>

            {/* {!admin ? (
                <Card.Actions style={styles.cardActions}>
                    {productInCart ? (
                        <TextInput
                            disabled
                            textColor={theme.colors.custom_blue}
                            outlineStyle={{
                                borderColor: theme.colors.custom_green_dark
                            }}
                            contentStyle={{
                                justifyContent: 'center',
                                textAlign: 'center',
                                fontSize: 18,
                                fontFamily: Fonts.ManropeBold
                            }}
                            style={styles.qtyInput}
                            value={String(quantity)}
                            keyboardType="numeric"
                            left={<Input.Icon icon="minus" color={theme.colors.custom_green_dark} onPress={() => handleQuantityChange(quantity - 1)} />}
                            right={<Input.Icon icon="plus" color={theme.colors.custom_green_dark} onPress={() => handleQuantityChange(quantity + 1)} />}
                            onChangeText={(text) => handleQuantityChange(Number(text))}
                        />
                    ) : (
                        <ButtonCustom
                            mode="contained"
                            style={styles.button}
                            textColor={theme.colors.surface}
                            onPress={handleAddToCart}
                        >
                            Agregar
                        </ButtonCustom>
                    )}
                </Card.Actions>
            ) : (
                <Card.Actions style={styles.cardActions}>
                    <ButtonCustom
                        mode="contained"
                        style={styles.button}
                        textColor={theme.colors.surface}
                        onPress={() => navigation.navigate('updateproduct', { id: item.id })}
                    >
                        Editar
                    </ButtonCustom>
                </Card.Actions>
            )} */}

            <Card.Actions style={styles.cardActions}
            >
                {productInCart ? (
                    <View style={styles.qtyRow}>
                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={() => handleQuantityChange(quantity - 1)}
                            accessibilityLabel="Disminuir cantidad"
                        >
                            <Icon name="minus" size={20} />
                        </TouchableOpacity>

                        <TextInput
                            value={String(quantity)}
                            onChangeText={(text) => handleQuantityChange(Number(text))}
                            keyboardType="numeric"
                            style={styles.qtyTextInput}
                            mode="outlined" // si usas react-native-paper
                            disabled
                            outlineStyle={{
                                borderColor: theme.colors.custom_green_dark,
                            }}
                        // elimina left/right icons para evitar solapamientos
                        />

                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={() => handleQuantityChange(quantity + 1)}
                            accessibilityLabel="Aumentar cantidad"
                        >
                            <Icon name="plus" size={20} />
                        </TouchableOpacity>
                    </View>
                ) : (
                    <ButtonCustom
                        mode="contained"
                        style={styles.button}
                        textColor={theme.colors.surface}
                        onPress={handleAddToCart}
                    >
                        Agregar
                    </ButtonCustom>
                )}
            </Card.Actions>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: 14,
        backgroundColor: theme.colors.background,
        marginHorizontal: 6,
        marginVertical: 2,
        overflow: 'hidden'
    },

    // Imagen responsiva sin recortes en diferentes pantallas/orientaciones
    containerImg: {
        width: '100%',
        aspectRatio: 1.6, // ~16:10; ajusta si quieres más alto/bajo
        backgroundColor: theme.colors.custom_grey_light,
        overflow: 'hidden'
    },
    imageProd: {
        width: '100%',
        height: '100%'
    },

    // Contenido con padding inferior para no chocar con las acciones
    containerProd: {
        paddingTop: 12,
        paddingHorizontal: 12,
        paddingBottom: 8
    },

    // Título sin altura fija para evitar recortes por densidad o escalado del sistema
    nameProd: {
        fontSize: 15,
        fontFamily: Fonts.ManropeSemibold,
        color: theme.colors.custom_blue,
        marginBottom: 4
    },

    price: {
        fontSize: 20,
        fontFamily: Fonts.ManropeBold,
        color: theme.colors.custom_blue
    },
    unidad: {
        fontSize: 14,
        fontFamily: Fonts.ManropeBold,
        color: theme.colors.custom_grey,
        marginBottom: 4
    },

    stockText: {
        fontFamily: Fonts.ManropeMedium,
        fontSize: 13,
        marginTop: 4
    },
    lowStock: {
        color: theme.colors.custom_green_dark
    },
    outOfStock: {
        color: theme.colors.custom_green_dark
    },

    containerRac: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    star: {
        marginRight: 2
    },
    reviewCount: {
        fontSize: 13,
        fontFamily: Fonts.ManropeMedium,
        color: theme.colors.custom_grey,
        marginLeft: 4
    },

    // Acciones alineadas en todas las densidades/tamaños
    // cardActions: {
    //     paddingHorizontal: 12,
    //     paddingVertical: 8,
    //     alignItems: 'center',
    //     justifyContent: 'space-between',
    //     minHeight: 56
    // },

    // // Input de cantidad con ancho/altura mínimos predecibles
    // qtyInput: {
    //     height: 44,
    //     minWidth: 120,
    //     // alignSelf: 'center',
    //     marginVertical: 8
    // },

    cardActions: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        overflow: 'visible', // importante
        minHeight: 95,
        borderColor: 'red'
    },
    qtyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 6,
        // opcional: backgroundColor: '#f1f1f1',
        // zIndex para evitar ser recortado por siblings en Android
        zIndex: 10,
        elevation: 0,
    },
    qtyTextInput: {
        minWidth: 70,
        maxWidth: 120,
        height: 40,
        textAlign: 'center',
        fontSize: 18,
        paddingVertical: 0,
    },

    button: {
        borderRadius: 30,
        backgroundColor: theme.colors.custom_blue
    },

});
