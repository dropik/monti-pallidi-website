import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/constrainted_section.dart';
import 'package:monti_pallidi_website/widgets/utils.dart';

class RefsSection extends StatelessWidget {
  const RefsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;

    return SizedBox(
      width: double.infinity,
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: colorScheme.inverseSurface,
        ),
        child: ConstraintedSection(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  children: [
                    IconButton(
                      onPressed: () {
                        goToExternal('https://www.fassa.com/');
                      },
                      hoverColor: Colors.transparent,
                      focusColor: Colors.transparent,
                      highlightColor: Colors.transparent,
                      splashColor: Colors.transparent,
                      disabledColor: Colors.transparent,
                      icon: Image.asset(
                        'images/val_di_fassa.png',
                        width: 58,
                        height: 80,
                      ),
                    ),
                    const SizedBox(width: 64),
                    IconButton(
                      onPressed: () {
                        goToExternal('https://www.visittrentino.info/');
                      },
                      hoverColor: Colors.transparent,
                      focusColor: Colors.transparent,
                      highlightColor: Colors.transparent,
                      splashColor: Colors.transparent,
                      disabledColor: Colors.transparent,
                      icon: Image.asset(
                        'images/trentino.png',
                        width: 121,
                        height: 40,
                      ),
                    ),
                    const SizedBox(width: 64),
                    IconButton(
                      onPressed: () {
                        goToExternal('https://www.dolomitisuperski.com/');
                      },
                      hoverColor: Colors.transparent,
                      focusColor: Colors.transparent,
                      highlightColor: Colors.transparent,
                      splashColor: Colors.transparent,
                      disabledColor: Colors.transparent,
                      icon: Image.asset(
                        'images/superski.png',
                        width: 150,
                        height: 38,
                      ),
                    ),
                  ],
                ),
                IconButton(
                  onPressed: () {
                    goToExternal(
                        'https://www.facebook.com/rifugiomontipallidi/');
                  },
                  icon: Icon(
                    Icons.facebook,
                    color: colorScheme.onInverseSurface,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
