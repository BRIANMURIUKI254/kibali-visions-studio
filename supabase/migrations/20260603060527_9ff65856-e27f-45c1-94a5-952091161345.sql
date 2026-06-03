CREATE POLICY "Portfolio read public"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio');

CREATE POLICY "Portfolio admins insert"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'portfolio' AND (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'editor'::app_role)));

CREATE POLICY "Portfolio admins update"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'portfolio' AND (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'editor'::app_role)));

CREATE POLICY "Portfolio admins delete"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'portfolio' AND (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'editor'::app_role)));