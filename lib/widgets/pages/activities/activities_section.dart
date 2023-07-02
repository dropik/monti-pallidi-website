import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/pages/constrainted_section.dart';

class ActivitiesSection extends StatelessWidget {
  const ActivitiesSection({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final headlineMedium = theme.textTheme.headlineMedium?.copyWith(
      color: theme.colorScheme.onSurface,
    );
    final bodyMedium = theme.textTheme.bodyMedium?.copyWith(
      color: theme.colorScheme.onSurface,
    );

    return ConstraintedSection(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 16),
        child: Row(
          children: [
            Expanded(
              child: Column(
                children: [
                  Card(
                    clipBehavior: Clip.hardEdge,
                    child: Column(
                      children: [
                        Container(
                          clipBehavior: Clip.hardEdge,
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: AspectRatio(
                            aspectRatio: 4 / 3,
                            child: Image.asset(
                              'images/trekking.jpg',
                              fit: BoxFit.cover,
                            ),
                          ),
                        ),
                        Container(
                          padding: const EdgeInsets.all(16),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'Trekking',
                                style: headlineMedium,
                              ),
                              const SizedBox(height: 32),
                              Text(
                                'Numerosi percorsi nel Gruppo del Sella che puoi iniziare senza toccare neanche il volante della tua macchina partendo direttamente dal nostro rifugio. Raggiungi facilmente il Passo Sella o il Passo Pordoi e tutti i sentieri collegati.',
                                style: bodyMedium,
                              ),
                              const SizedBox(height: 32),
                              Align(
                                alignment: Alignment.centerRight,
                                child: FilledButton(
                                  onPressed: () {},
                                  style: FilledButton.styleFrom(
                                    fixedSize: const Size.fromHeight(40),
                                  ),
                                  child: Text('Scopri di più'),
                                ),
                              )
                            ],
                          ),
                        )
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: Column(
                children: [],
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: Column(
                children: [],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
