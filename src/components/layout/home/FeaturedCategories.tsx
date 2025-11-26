import React, { useEffect, useState, useCallback } from 'react';
import { StyleSheet, View, ScrollView, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { theme } from '@core/theme';

import { Fonts } from '@core/constants/fontsContans';
import { CardCategory } from '@components/card/CardCategory';
import { StackParams } from '@core/navigation';

import { Category, CategoryResponse } from '@core/interfaces/caregory.interfaces';
import apiHelpers from '@core/auth/apiHelpers';
import { LoandingPage } from '@components/LoandingPage';
import { NotFound } from '@components/NotFound';
import { handleFilter } from '@core/root-store/actions/filter.action';

// importa tu action creator (ajusta la ruta si es otra)

interface Props extends NativeStackScreenProps<StackParams> {}

export const FeaturedCategories = ({ navigation }: Props) => {
  const dispatch = useDispatch();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  
  const loadCategories = useCallback(async () => {
    setLoading(true);
    try {
      const { data: { data, error } } = await apiHelpers.get<CategoryResponse>('categoria/get');
      let result: Category[] = [];
      if (!error && Array.isArray(data)) {
        result = data.filter((obj: any) => {
          const statusOk = !!obj.status;
          // Normalizamos count y aceptamos números > 0
          const count = Number(String(obj.count ?? '0').trim());
          const hasCount = !Number.isNaN(count) && count > 0;
          return statusOk && hasCount;
        });
      }
      setCategories(result);
    } catch (err) {
      console.error('Error cargando categorías', err);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, []);
  

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const handlePressCategory = useCallback((category: Category) => {
    // Guarda el filtro en redux y navega al catálogo
    try {
      dispatch(handleFilter({ category: category.id }));
    } catch (err) {
      // si usas Thunks u otro middleware, podrías manejar errores aquí
      console.error('Error dispatching filter', err);
    }
    navigation.navigate('catalog' as any);
  }, [dispatch, navigation]);

  return (
    <View style={{ marginHorizontal: 16, marginBottom: 10 }}>
      <Text variant="titleLarge" style={styles.title}>
        Categorías destacadas
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => {
          const key = (category as any).id ?? (category as any)._id ?? category.title;
          return (
            <Pressable key={key} onPress={() => handlePressCategory(category)}>
              <CardCategory category={category} navigation={navigation} />
            </Pressable>
          );
        })}
      </ScrollView>

      {loading && (
        <LoandingPage
          size={30}
          color={theme.colors.primary}
          text={'Cargando Categorías...'}
          textStyle={{ color: theme.colors.custom_blue }}
        />
      )}

      {!loading && categories.length === 0 && (
        <NotFound text={'No se encontraron categorías'} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontFamily: Fonts.DMSansBold,
    color: theme.colors.custom_blue,
    paddingVertical: 20,
  },
  scrollContent: {
    paddingHorizontal: 0,
  },
});
