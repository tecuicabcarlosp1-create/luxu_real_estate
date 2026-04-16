-- Actualizar la función handle_new_user para ser más robusta y manejar metadatos de OAuth de forma segura
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    name_val TEXT;
    avatar_val TEXT;
BEGIN
    -- Intentar obtener el nombre de diferentes campos comunes en metadatos de OAuth
    name_val := COALESCE(
        NEW.raw_user_meta_data->>'full_name',
        NEW.raw_user_meta_data->>'name',
        NEW.raw_user_meta_data->>'user_name',
        'User'
    );

    -- Intentar obtener el avatar de diferentes campos comunes
    avatar_val := COALESCE(
        NEW.raw_user_meta_data->>'avatar_url',
        NEW.raw_user_meta_data->>'picture',
        ''
    );

    -- Insertar en perfiles con manejo de errores para evitar fallos catastróficos en el login
    BEGIN
        INSERT INTO public.profiles (id, name, avatar_url, role, status)
        VALUES (NEW.id, name_val, avatar_val, 'Buyer', 'Active')
        ON CONFLICT (id) DO NOTHING;
    EXCEPTION WHEN OTHERS THEN
        -- Loguear el error si es posible o simplemente continuar
        -- En Supabase, RAISE NOTICE puede ser visto en logs
        RAISE NOTICE 'Error in handle_new_user trigger for user %: %', NEW.id, SQLERRM;
    END;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;
